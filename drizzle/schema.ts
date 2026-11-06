import { int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/** Core user table backing the administrator-only moderation login. */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

/** Poll questions/options are editorial definitions. This table stores only moderator state. */
export const hubPollStates = mysqlTable("hub_poll_states", {
  pollId: varchar("pollId", { length: 80 }).primaryKey(),
  status: mysqlEnum("status", ["active", "completed"]).default("active").notNull(),
  updatedBy: int("updatedBy").notNull().references(() => users.id),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const hubPollVotes = mysqlTable("hub_poll_votes", {
  id: int("id").autoincrement().primaryKey(),
  pollId: varchar("pollId", { length: 80 }).notNull(),
  optionId: varchar("optionId", { length: 100 }).notNull(),
  /** One-way hash of a high-entropy, HTTP-only browser token; raw tokens are not stored. */
  voterHash: varchar("voterHash", { length: 64 }).notNull(),
  /** Retained for schema compatibility; the public site no longer writes account-linked votes. */
  accountHash: varchar("accountHash", { length: 64 }),
  userId: int("userId").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  oneVotePerPollAndVisitor: uniqueIndex("hub_poll_vote_visitor_uniq").on(table.pollId, table.voterHash),
  oneVotePerPollAndAccount: uniqueIndex("hub_poll_vote_account_uniq").on(table.pollId, table.accountHash),
}));

export const hubDiscussions = mysqlTable("hub_discussions", {
  id: int("id").autoincrement().primaryKey(),
  /** New public posts are anonymous; this nullable relation is legacy-only. */
  authorId: int("authorId").references(() => users.id, { onDelete: "set null" }),
  /** One-way hash of a random HTTP-only browser token; never a name or account ID. */
  visitorHash: varchar("visitorHash", { length: 64 }).notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  body: text("body").notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  status: mysqlEnum("status", ["active", "hidden", "removed"]).default("active").notNull(),
  moderatedBy: int("moderatedBy").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const hubDiscussionComments = mysqlTable("hub_discussion_comments", {
  id: int("id").autoincrement().primaryKey(),
  discussionId: int("discussionId").notNull().references(() => hubDiscussions.id, { onDelete: "cascade" }),
  authorId: int("authorId").references(() => users.id, { onDelete: "set null" }),
  visitorHash: varchar("visitorHash", { length: 64 }).notNull(),
  body: varchar("body", { length: 1000 }).notNull(),
  status: mysqlEnum("status", ["active", "hidden"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const hubDiscussionReactions = mysqlTable("hub_discussion_reactions", {
  id: int("id").autoincrement().primaryKey(),
  discussionId: int("discussionId").notNull().references(() => hubDiscussions.id, { onDelete: "cascade" }),
  userId: int("userId").references(() => users.id, { onDelete: "set null" }),
  visitorHash: varchar("visitorHash", { length: 64 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  oneReactionPerUserAndDiscussion: uniqueIndex("hub_discussion_reaction_user_uniq").on(table.discussionId, table.userId),
  oneReactionPerVisitorAndDiscussion: uniqueIndex("hub_discussion_reaction_visitor_uniq").on(table.discussionId, table.visitorHash),
}));

export const hubDiscussionReports = mysqlTable("hub_discussion_reports", {
  id: int("id").autoincrement().primaryKey(),
  discussionId: int("discussionId").notNull().references(() => hubDiscussions.id, { onDelete: "cascade" }),
  reporterId: int("reporterId").references(() => users.id, { onDelete: "set null" }),
  visitorHash: varchar("visitorHash", { length: 64 }).notNull(),
  reason: varchar("reason", { length: 240 }).notNull(),
  status: mysqlEnum("status", ["open", "reviewed", "action_taken"]).default("open").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  resolvedAt: timestamp("resolvedAt"),
  resolvedBy: int("resolvedBy").references(() => users.id, { onDelete: "set null" }),
}, (table) => ({
  oneReportPerMemberAndDiscussion: uniqueIndex("hub_discussion_report_user_uniq").on(table.discussionId, table.reporterId),
  oneReportPerVisitorAndDiscussion: uniqueIndex("hub_discussion_report_visitor_uniq").on(table.discussionId, table.visitorHash),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
