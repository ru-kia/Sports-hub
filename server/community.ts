import { createHash, randomBytes } from "node:crypto";
import { and, desc, eq, inArray, or, sql } from "drizzle-orm";
import { parse } from "cookie";
import { z } from "zod";
import { DISCUSSION_PROMPTS, POLLS, SPORTS } from "@shared/content";
import {
  hubDiscussionComments,
  hubDiscussionReactions,
  hubDiscussionReports,
  hubDiscussions,
  hubMemberProfiles,
  hubPollStates,
  hubPollVotes,
  users,
} from "../drizzle/schema";
import { getDb } from "./db";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";

const POLL_VISITOR_COOKIE = "ash_poll_visitor";
const DAY = 24 * 60 * 60 * 1000;
const ALLOWED_CATEGORIES = new Set(["Across sports", "Women's sports", ...SPORTS.map((sport) => sport.name)]);

function voterHash(ctx: { req: { headers: { cookie?: string }; get(name: string): string | undefined }; res: { cookie: Function }; user?: { openId: string } | null }) {
  const cookieValue = parse(ctx.req.headers.cookie ?? "")[POLL_VISITOR_COOKIE];
  const raw = cookieValue && /^[0-9a-f]{64}$/i.test(cookieValue) ? cookieValue : randomBytes(32).toString("hex");
  if (raw !== cookieValue) {
    const origin = ctx.req.get("origin") ?? "";
    const forwardedProto = ctx.req.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const publicHttps = forwardedProto === "https" || origin.startsWith("https://");
    ctx.res.cookie(POLL_VISITOR_COOKIE, raw, {
      httpOnly: true,
      maxAge: 365 * DAY,
      path: "/",
      sameSite: publicHttps ? "none" : "lax",
      secure: publicHttps,
    });
  }
  return {
    browserHash: createHash("sha256").update(`african-sports-hub-visitor:${raw}`).digest("hex"),
    accountHash: ctx.user?.openId ? createHash("sha256").update(`african-sports-hub-account:${ctx.user.openId}`).digest("hex") : null,
  };
}

function activePoll(pollId: string) {
  const poll = POLLS.find((item) => item.id === pollId);
  if (!poll) throw new TRPCError({ code: "NOT_FOUND", message: "That poll is unavailable." });
  return poll;
}

function validateCategory(category: string) {
  if (!ALLOWED_CATEGORIES.has(category)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Choose a listed sport category." });
  }
}

function duplicateKey(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const item = error as { code?: string; errno?: number };
  return item.code === "ER_DUP_ENTRY" || item.errno === 1062;
}

const dbRequired = () => {
  throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Community storage is temporarily unavailable." });
};

export const communityRouter = router({
  profile: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return { bio: "", country: null, favoriteSport: null };
      const [profile] = await db.select({ bio: hubMemberProfiles.bio, country: hubMemberProfiles.country, favoriteSport: hubMemberProfiles.favoriteSport })
        .from(hubMemberProfiles).where(eq(hubMemberProfiles.userId, ctx.user.id)).limit(1);
      return profile ?? { bio: "", country: null, favoriteSport: null };
    }),
    save: protectedProcedure.input(z.object({
      bio: z.string().trim().max(280),
      country: z.string().trim().max(64).nullable(),
      favoriteSport: z.string().trim().max(64).nullable(),
    })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return dbRequired();
      await db.insert(hubMemberProfiles).values({
        userId: ctx.user.id,
        bio: input.bio,
        country: input.country || null,
        favoriteSport: input.favoriteSport || null,
      }).onDuplicateKeyUpdate({ set: {
        bio: input.bio,
        country: input.country || null,
        favoriteSport: input.favoriteSport || null,
        updatedAt: new Date(),
      } });
      return { success: true } as const;
    }),
  }),

  polls: router({
    list: publicProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      const hashes = voterHash(ctx);
      const voteRows = db ? await db.select({ pollId: hubPollVotes.pollId, optionId: hubPollVotes.optionId, voterHash: hubPollVotes.voterHash, accountHash: hubPollVotes.accountHash })
        .from(hubPollVotes) : [];
      const overrides = db ? await db.select({ pollId: hubPollStates.pollId, status: hubPollStates.status }).from(hubPollStates) : [];
      const states = new Map(overrides.map((item) => [item.pollId, item.status]));
      return POLLS.map((poll) => {
        const rows = voteRows.filter((row) => row.pollId === poll.id);
        const personal = rows.find((row) => row.voterHash === hashes.browserHash || Boolean(hashes.accountHash && row.accountHash === hashes.accountHash));
        const totalVotes = rows.length;
        const options = poll.options.map((option, index) => {
          const optionId = `${poll.id}-${index + 1}`;
          const votes = rows.filter((row) => row.optionId === optionId).length;
          return { optionId, option, votes, percentage: totalVotes ? Math.round((votes / totalVotes) * 100) : 0 };
        });
        return {
          id: poll.id,
          category: poll.category,
          question: poll.question,
          status: states.get(poll.id) ?? poll.status,
          closesAt: poll.closesAt,
          totalVotes,
          options,
          hasVoted: Boolean(personal),
          myOptionId: personal?.optionId ?? null,
        };
      });
    }),
    vote: publicProcedure.input(z.object({ pollId: z.string().min(1).max(80), optionId: z.string().min(1).max(100) }))
      .mutation(async ({ ctx, input }) => {
        const poll = activePoll(input.pollId);
        const optionIndex = poll.options.findIndex((_, index) => `${poll.id}-${index + 1}` === input.optionId);
        if (optionIndex < 0) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose an option in this poll." });
        const db = await getDb();
        if (!db) return dbRequired();
        const [state] = await db.select({ status: hubPollStates.status }).from(hubPollStates).where(eq(hubPollStates.pollId, poll.id)).limit(1);
        if ((state?.status ?? poll.status) !== "active") throw new TRPCError({ code: "BAD_REQUEST", message: "This poll is closed." });
        const hashes = voterHash(ctx);
        const voterIdentity = hashes.accountHash
          ? or(eq(hubPollVotes.voterHash, hashes.browserHash), eq(hubPollVotes.accountHash, hashes.accountHash))
          : eq(hubPollVotes.voterHash, hashes.browserHash);
        const [existing] = await db.select({ id: hubPollVotes.id }).from(hubPollVotes)
          .where(and(eq(hubPollVotes.pollId, poll.id), voterIdentity)).limit(1);
        if (existing) return { success: true, alreadyVoted: true } as const;
        try {
          await db.insert(hubPollVotes).values({
            pollId: poll.id,
            optionId: input.optionId,
            voterHash: hashes.browserHash,
            accountHash: hashes.accountHash,
            userId: ctx.user?.id ?? null,
          });
        } catch (error) {
          if (duplicateKey(error)) throw new TRPCError({ code: "CONFLICT", message: "You have already voted in this poll." });
          throw error;
        }
        return { success: true, alreadyVoted: false } as const;
      }),
  }),

  discussions: router({
    list: publicProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];
      const posts = await db.select({
        id: hubDiscussions.id,
        title: hubDiscussions.title,
        body: hubDiscussions.body,
        category: hubDiscussions.category,
        createdAt: hubDiscussions.createdAt,
        authorName: users.name,
      }).from(hubDiscussions)
        .leftJoin(users, eq(hubDiscussions.authorId, users.id))
        .where(eq(hubDiscussions.status, "active"))
        .orderBy(desc(hubDiscussions.createdAt)).limit(100);
      const ids = posts.map((post) => post.id);
      if (!ids.length) return [];
      const comments = await db.select({ discussionId: hubDiscussionComments.discussionId, count: sql<number>`count(*)` })
        .from(hubDiscussionComments).where(and(inArray(hubDiscussionComments.discussionId, ids), eq(hubDiscussionComments.status, "active")))
        .groupBy(hubDiscussionComments.discussionId);
      const reactions = await db.select({ discussionId: hubDiscussionReactions.discussionId, count: sql<number>`count(*)` })
        .from(hubDiscussionReactions).where(inArray(hubDiscussionReactions.discussionId, ids))
        .groupBy(hubDiscussionReactions.discussionId);
      const reacted = ctx.user
        ? await db.select({ discussionId: hubDiscussionReactions.discussionId }).from(hubDiscussionReactions)
          .where(and(inArray(hubDiscussionReactions.discussionId, ids), eq(hubDiscussionReactions.userId, ctx.user.id)))
        : [];
      const commentCounts = new Map(comments.map((item) => [item.discussionId, Number(item.count)]));
      const reactionCounts = new Map(reactions.map((item) => [item.discussionId, Number(item.count)]));
      const reactedIds = new Set(reacted.map((item) => item.discussionId));
      return posts.map((post) => ({
        ...post,
        authorName: post.authorName || "Community member",
        commentCount: commentCounts.get(post.id) ?? 0,
        reactionCount: reactionCounts.get(post.id) ?? 0,
        hasReacted: reactedIds.has(post.id),
      }));
    }),
    comments: publicProcedure.input(z.object({ discussionId: z.number().int().positive() })).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const exists = await db.select({ id: hubDiscussions.id }).from(hubDiscussions)
        .where(and(eq(hubDiscussions.id, input.discussionId), eq(hubDiscussions.status, "active"))).limit(1);
      if (!exists.length) throw new TRPCError({ code: "NOT_FOUND", message: "This discussion is not available." });
      const rows = await db.select({ id: hubDiscussionComments.id, body: hubDiscussionComments.body, createdAt: hubDiscussionComments.createdAt, authorName: users.name })
        .from(hubDiscussionComments).leftJoin(users, eq(hubDiscussionComments.authorId, users.id))
        .where(and(eq(hubDiscussionComments.discussionId, input.discussionId), eq(hubDiscussionComments.status, "active")))
        .orderBy(desc(hubDiscussionComments.createdAt)).limit(100);
      return rows.map((row) => ({ ...row, authorName: row.authorName || "Community member" }));
    }),
    create: protectedProcedure.input(z.object({
      title: z.string().trim().min(5).max(160),
      body: z.string().trim().min(10).max(2000),
      category: z.string().trim().min(1).max(64),
    })).mutation(async ({ ctx, input }) => {
      validateCategory(input.category);
      const db = await getDb();
      if (!db) return dbRequired();
      const result = await db.insert(hubDiscussions).values({
        authorId: ctx.user.id,
        title: input.title,
        body: input.body,
        category: input.category,
      });
      return { id: Number(result[0].insertId), success: true } as const;
    }),
    addComment: protectedProcedure.input(z.object({
      discussionId: z.number().int().positive(),
      body: z.string().trim().min(1).max(1000),
    })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return dbRequired();
      const [discussion] = await db.select({ id: hubDiscussions.id }).from(hubDiscussions)
        .where(and(eq(hubDiscussions.id, input.discussionId), eq(hubDiscussions.status, "active"))).limit(1);
      if (!discussion) throw new TRPCError({ code: "NOT_FOUND", message: "This discussion is not open for comments." });
      await db.insert(hubDiscussionComments).values({ discussionId: input.discussionId, authorId: ctx.user.id, body: input.body });
      return { success: true } as const;
    }),
    toggleReaction: protectedProcedure.input(z.object({ discussionId: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return dbRequired();
      const [discussion] = await db.select({ id: hubDiscussions.id }).from(hubDiscussions)
        .where(and(eq(hubDiscussions.id, input.discussionId), eq(hubDiscussions.status, "active"))).limit(1);
      if (!discussion) throw new TRPCError({ code: "NOT_FOUND", message: "This discussion is not available." });
      const [existing] = await db.select({ id: hubDiscussionReactions.id }).from(hubDiscussionReactions)
        .where(and(eq(hubDiscussionReactions.discussionId, input.discussionId), eq(hubDiscussionReactions.userId, ctx.user.id))).limit(1);
      if (existing) {
        await db.delete(hubDiscussionReactions).where(eq(hubDiscussionReactions.id, existing.id));
        return { reacted: false } as const;
      }
      try {
        await db.insert(hubDiscussionReactions).values({ discussionId: input.discussionId, userId: ctx.user.id });
      } catch (error) {
        if (!duplicateKey(error)) throw error;
      }
      return { reacted: true } as const;
    }),
    report: protectedProcedure.input(z.object({
      discussionId: z.number().int().positive(),
      reason: z.string().trim().min(4).max(240),
    })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return dbRequired();
      const [discussion] = await db.select({ id: hubDiscussions.id }).from(hubDiscussions)
        .where(and(eq(hubDiscussions.id, input.discussionId), eq(hubDiscussions.status, "active"))).limit(1);
      if (!discussion) throw new TRPCError({ code: "NOT_FOUND", message: "This discussion is not available." });
      try {
        await db.insert(hubDiscussionReports).values({ discussionId: input.discussionId, reporterId: ctx.user.id, reason: input.reason });
      } catch (error) {
        if (duplicateKey(error)) throw new TRPCError({ code: "CONFLICT", message: "You have already reported this discussion." });
        throw error;
      }
      return { success: true } as const;
    }),
  }),

  moderation: router({
    reports: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return dbRequired();
      const rows = await db.select({
        reportId: hubDiscussionReports.id,
        discussionId: hubDiscussionReports.discussionId,
        discussionTitle: hubDiscussions.title,
        discussionStatus: hubDiscussions.status,
        reason: hubDiscussionReports.reason,
        reporterName: users.name,
        createdAt: hubDiscussionReports.createdAt,
      }).from(hubDiscussionReports)
        .innerJoin(hubDiscussions, eq(hubDiscussionReports.discussionId, hubDiscussions.id))
        .leftJoin(users, eq(hubDiscussionReports.reporterId, users.id))
        .where(eq(hubDiscussionReports.status, "open"))
        .orderBy(desc(hubDiscussionReports.createdAt)).limit(100);
      return rows.map((row) => ({ ...row, reporterName: row.reporterName || "Member" }));
    }),
    setDiscussionStatus: adminProcedure.input(z.object({ discussionId: z.number().int().positive(), status: z.enum(["active", "hidden", "removed"]) }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) return dbRequired();
        await db.update(hubDiscussions).set({ status: input.status, moderatedBy: ctx.user.id, updatedAt: new Date() })
          .where(eq(hubDiscussions.id, input.discussionId));
        await db.update(hubDiscussionReports).set({ status: input.status === "active" ? "reviewed" : "action_taken", resolvedAt: new Date(), resolvedBy: ctx.user.id })
          .where(and(eq(hubDiscussionReports.discussionId, input.discussionId), eq(hubDiscussionReports.status, "open")));
        return { success: true } as const;
      }),
    resolveReport: adminProcedure.input(z.object({ reportId: z.number().int().positive(), status: z.enum(["reviewed", "action_taken"]) }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) return dbRequired();
        await db.update(hubDiscussionReports).set({ status: input.status, resolvedAt: new Date(), resolvedBy: ctx.user.id })
          .where(eq(hubDiscussionReports.id, input.reportId));
        return { success: true } as const;
      }),
    setPollStatus: adminProcedure.input(z.object({ pollId: z.string().min(1).max(80), status: z.enum(["active", "completed"]) }))
      .mutation(async ({ ctx, input }) => {
        activePoll(input.pollId);
        const db = await getDb();
        if (!db) return dbRequired();
        await db.insert(hubPollStates).values({ pollId: input.pollId, status: input.status, updatedBy: ctx.user.id })
          .onDuplicateKeyUpdate({ set: { status: input.status, updatedBy: ctx.user.id, updatedAt: new Date() } });
        return { success: true } as const;
      }),
  }),
});
