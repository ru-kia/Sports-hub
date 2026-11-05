import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Flag, Heart, MessageCircle, Send, ShieldAlert, Vote } from "lucide-react";
import { Link } from "wouter";
import { DISCUSSION_PROMPTS, POLLS, SPORTS } from "@shared/content";
import { Breadcrumbs, Tag } from "@/components/Editorial";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { toast } from "sonner";

type PollOption = { optionId: string; option: string; votes: number; percentage: number };
type PollView = { id: string; category: string; question: string; status: "active" | "completed"; closesAt: string | null; totalVotes: number; options: PollOption[]; hasVoted: boolean; myOptionId: string | null };
type DiscussionItem = { id: number | string; title: string; body: string; category: string; authorName: string; createdAt: string | Date; commentCount: number; reactionCount: number; hasReacted?: boolean; isPrompt?: boolean };

function beginSignIn() {
  try { startLogin(); }
  catch (error) { toast.error(error instanceof Error ? error.message : "Sign-in is unavailable."); }
}

function PollCard({ poll, refresh }: { poll: PollView; refresh: () => void }) {
  const vote = trpc.community.polls.vote.useMutation({
    onSuccess: (data) => { toast.success(data.alreadyVoted ? "Your vote is already recorded." : "Thanks — your vote is in."); refresh(); },
    onError: (error) => { if (error.data?.code === "CONFLICT") { toast.info("You have already voted in this poll."); refresh(); } else toast.error(error.message); },
  });
  const [selected, setSelected] = useState("");
  const justVoted = vote.data?.success === true;
  const hasVoted = poll.hasVoted || justVoted;
  const chosenId = poll.myOptionId ?? (justVoted ? selected : null);
  const submitVote = () => {
    if (!selected) { toast.info("Choose an option first."); return; }
    vote.mutate({ pollId: poll.id, optionId: selected });
  };
  return <article className="poll-card"><div className="poll-card-head"><span className="poll-live"><i />{poll.status === "active" ? "OPEN POLL" : "COMPLETED"}</span><Tag>{poll.category}</Tag></div><h2>{poll.question}</h2><p className="poll-description">Vote once. Results and percentages appear after you submit your choice.</p><div className="poll-options" role="radiogroup" aria-label={poll.question}>{poll.options.map((option) => {
    const current = selected === option.optionId;
    const voted = chosenId === option.optionId;
    return <button key={option.optionId} className={`poll-option ${hasVoted ? "show-result" : ""} ${current ? "chosen" : ""}`} type="button" role="radio" aria-checked={current || voted} onClick={() => !hasVoted && setSelected(option.optionId)} disabled={hasVoted || poll.status !== "active"}><span className="poll-option-label"><i className="poll-radio">{(current || voted) && <b />}</i><span>{option.option}</span></span>{hasVoted && <span className="poll-percentage">{option.percentage}%</span>}{hasVoted && <span className="poll-bar-track"><i style={{ width: `${option.percentage}%` }} /></span>}</button>;
  })}</div><div className="poll-card-footer"><span><Vote size={14} />{poll.totalVotes} {poll.totalVotes === 1 ? "vote" : "votes"}{poll.closesAt ? ` · Closes ${poll.closesAt}` : ""}</span>{!hasVoted && poll.status === "active" ? <button className="button-primary poll-submit" onClick={submitVote} disabled={vote.isPending || !selected}>{vote.isPending ? "Submitting…" : "Vote"}<ArrowRight size={14} /></button> : <span className="poll-thanks">{poll.status === "completed" ? "Poll archived" : "Your vote is included"}</span>}</div></article>;
}

function NewDiscussionForm({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const create = trpc.community.discussions.create.useMutation({ onSuccess: () => { toast.success("Your discussion is live."); onCreated(); onClose(); }, onError: (error) => { toast.error(error.message); if (error.data?.code === "UNAUTHORIZED") beginSignIn(); } });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("Across sports");
  const submit = (event: FormEvent) => { event.preventDefault(); create.mutate({ title, body, category }); };
  return <form className="discussion-form" onSubmit={submit}><div className="discussion-form-top"><div><span className="eyebrow"><span className="eyebrow-mark" />START A DISCUSSION</span><h2>Put an idea in play.</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close form">×</button></div><label>Title or question<input value={title} onChange={(event) => setTitle(event.target.value)} minLength={5} maxLength={160} required placeholder="What do you want the community to discuss?" /></label><label>Sport category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>Across sports</option><option>Women's sports</option>{SPORTS.map((item) => <option key={item.id}>{item.name}</option>)}</select></label><label>Your opening post<textarea value={body} onChange={(event) => setBody(event.target.value)} minLength={10} maxLength={2000} required placeholder="Share your perspective respectfully…" /></label><div className="form-bottom"><span>Sign-in required · Be respectful and constructive</span><button className="button-dark" type="submit" disabled={create.isPending}>{create.isPending ? "Publishing…" : "Post discussion"}<Send size={14} /></button></div></form>;
}

function DiscussionCard({ item, signedIn, refetch }: { item: DiscussionItem; signedIn: boolean; refetch: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [comment, setComment] = useState("");
  const [showReport, setShowReport] = useState(false);
  const discussionId = typeof item.id === "number" ? item.id : 0;
  const comments = trpc.community.discussions.comments.useQuery({ discussionId }, { enabled: expanded && !item.isPrompt, retry: false });
  const addComment = trpc.community.discussions.addComment.useMutation({ onSuccess: () => { setComment(""); comments.refetch(); refetch(); toast.success("Comment posted."); }, onError: (error) => { toast.error(error.message); if (error.data?.code === "UNAUTHORIZED") beginSignIn(); } });
  const react = trpc.community.discussions.toggleReaction.useMutation({ onSuccess: () => refetch(), onError: (error) => { toast.error(error.message); if (error.data?.code === "UNAUTHORIZED") beginSignIn(); } });
  const report = trpc.community.discussions.report.useMutation({ onSuccess: () => { setShowReport(false); toast.success("Report sent to moderators."); }, onError: (error) => { toast.error(error.message); if (error.data?.code === "UNAUTHORIZED") beginSignIn(); } });
  const date = item.createdAt ? new Date(item.createdAt) : null;
  const displayDate = item.isPrompt ? "EDITORIAL TOPIC" : date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date) : "RECENT";
  const submitComment = (event: FormEvent) => { event.preventDefault(); if (!signedIn) { toast.info("Sign in to submit a comment."); beginSignIn(); return; } if (item.isPrompt) { toast.info("Sign in to start a discussion on this topic."); beginSignIn(); return; } addComment.mutate({ discussionId, body: comment }); };
  const openReport = () => { if (!signedIn) { toast.info("Sign in to report a discussion."); beginSignIn(); return; } setShowReport(!showReport); };
  const support = () => { if (item.isPrompt || !signedIn) { toast.info("Sign in to react to a member discussion."); beginSignIn(); return; } react.mutate({ discussionId }); };
  return <article className="discussion-card"><div className="discussion-card-top"><Tag>{item.category}</Tag><span>{displayDate}</span></div><h3>{item.title}</h3><p className="discussion-body">{item.body}</p><div className="discussion-byline"><span className="discussion-avatar">{item.authorName.slice(0, 1).toUpperCase()}</span><span>{item.isPrompt ? "African Sports Hub editorial" : item.authorName}</span><span className="discussion-spacer" />{!item.isPrompt && <button className="quiet-button report-button" onClick={openReport} aria-label="Report discussion"><Flag size={13} /> Report</button>}</div>
    {showReport && <form className="report-form" onSubmit={(event) => { event.preventDefault(); report.mutate({ discussionId, reason: "Community guidelines concern" }); }}><ShieldAlert size={15} /><span>Report this discussion for moderator review.</span><button type="submit" disabled={report.isPending}>{report.isPending ? "Sending…" : "Submit report"}</button></form>}
    <div className="discussion-actions"><button onClick={support} className={item.hasReacted ? "reacted" : ""}><Heart size={15} /> {item.reactionCount} <span>Support</span></button><button onClick={() => setExpanded(!expanded)}><MessageCircle size={15} /> {item.commentCount} <span>Comments</span></button><button className="discussion-expand" onClick={() => setExpanded(!expanded)}>{expanded ? "Close" : "Open thread"}<ArrowUpRight size={14} /></button></div>
    {expanded && <div className="discussion-thread">{item.isPrompt ? <div className="editorial-prompt-response"><p>This is a sample editorial topic, not a live member post. Sign in to start a real discussion about it.</p><button className="button-dark" onClick={beginSignIn}>Start this conversation <ArrowRight size={14} /></button></div> : <>{comments.data?.map((commentItem) => <div className="comment-row" key={commentItem.id}><span className="discussion-avatar">{(commentItem.authorName || "A").slice(0, 1).toUpperCase()}</span><div><b>{commentItem.authorName}</b><p>{commentItem.body}</p></div></div>)}{!comments.data?.length && <p className="no-comments">No comments yet. Keep the conversation respectful.</p>}<form className="comment-form" onSubmit={submitComment}><input value={comment} onChange={(event) => setComment(event.target.value)} maxLength={1000} required placeholder="Add your perspective…" aria-label="Add a comment" /><button type="submit" aria-label="Post comment" disabled={addComment.isPending}><Send size={15} /></button></form></>}</div>}
  </article>;
}

function ModeratorTools({ mode, polls, refreshPolls, refreshDiscussions }: { mode: "polls" | "reports"; polls: PollView[]; refreshPolls: () => void; refreshDiscussions: () => void }) {
  const reports = trpc.community.moderation.reports.useQuery(undefined, { enabled: mode === "reports", retry: false });
  const setPollStatus = trpc.community.moderation.setPollStatus.useMutation({ onSuccess: () => { refreshPolls(); toast.success("Poll status updated."); }, onError: (error) => toast.error(error.message) });
  const setDiscussionStatus = trpc.community.moderation.setDiscussionStatus.useMutation({ onSuccess: () => { reports.refetch(); refreshDiscussions(); toast.success("Discussion status updated."); }, onError: (error) => toast.error(error.message) });
  const resolveReport = trpc.community.moderation.resolveReport.useMutation({ onSuccess: () => reports.refetch(), onError: (error) => toast.error(error.message) });
  if (mode === "polls") return <section className="admin-tools"><span className="eyebrow"><span className="eyebrow-mark" />MODERATOR CONTROLS</span><h2>Manage poll status.</h2><p>Closing a poll freezes new votes and moves its authentic results into the archive.</p><div className="admin-poll-list">{polls.map((poll) => <div key={poll.id}><span><b>{poll.question}</b><small>{poll.totalVotes} real {poll.totalVotes === 1 ? "vote" : "votes"} · {poll.status}</small></span><button disabled={setPollStatus.isPending} onClick={() => setPollStatus.mutate({ pollId: poll.id, status: poll.status === "active" ? "completed" : "active" })}>{poll.status === "active" ? "Close poll" : "Reopen poll"}</button></div>)}</div></section>;
  return <section className="admin-tools"><span className="eyebrow"><span className="eyebrow-mark" />MODERATOR QUEUE</span><h2>Reports to review.</h2>{reports.isLoading && <p>Loading moderation queue…</p>}{reports.error && <p>Moderator reports are temporarily unavailable.</p>}{reports.data?.length ? reports.data.map((item) => <div className="moderation-report" key={item.reportId}><span><b>{item.discussionTitle}</b><small>Reported by {item.reporterName} · {item.reason}</small></span><div><button onClick={() => setDiscussionStatus.mutate({ discussionId: item.discussionId, status: "hidden" })} disabled={setDiscussionStatus.isPending}>Hide post</button><button onClick={() => setDiscussionStatus.mutate({ discussionId: item.discussionId, status: "removed" })} disabled={setDiscussionStatus.isPending}>Remove post</button><button onClick={() => resolveReport.mutate({ reportId: item.reportId, status: "reviewed" })} disabled={resolveReport.isPending}>Mark reviewed</button></div></div>) : !reports.isLoading && !reports.error ? <p>No open member reports.</p> : null}{reports.data?.length ? null : <div className="admin-poll-list">{polls.filter((poll) => poll.status === "completed").map((poll) => <div key={poll.id}><span><b>{poll.question}</b><small>Archive: {poll.totalVotes} authentic votes</small></span><button onClick={() => setPollStatus.mutate({ pollId: poll.id, status: "active" })} disabled={setPollStatus.isPending}>Reopen poll</button></div>)}</div>}</section>;
}

export default function ArenaPage() {
  const [tab, setTab] = useState("Polls");
  const [category, setCategory] = useState("All sports");
  const [showNew, setShowNew] = useState(false);
  const auth = trpc.auth.me.useQuery(undefined, { retry: false });
  const isAdmin = auth.data?.role === "admin";
  const polls = trpc.community.polls.list.useQuery(undefined, { retry: false });
  const threads = trpc.community.discussions.list.useQuery(undefined, { retry: false });
  const categories = ["All sports", "Across sports", "Women's sports", ...SPORTS.map((item) => item.name)];
  const pollViews: PollView[] = useMemo(() => polls.data ?? POLLS.map((poll) => ({
    id: poll.id,
    category: poll.category,
    question: poll.question,
    status: poll.status,
    closesAt: poll.closesAt,
    totalVotes: 0,
    options: poll.options.map((option, index) => ({ optionId: `${poll.id}-${index + 1}`, option, votes: 0, percentage: 0 })),
    hasVoted: false,
    myOptionId: null,
  })), [polls.data]);
  const threadItems = useMemo(() => {
    const saved = [...(threads.data ?? [])].sort((a, b) => (b.commentCount + b.reactionCount) - (a.commentCount + a.reactionCount));
    const live: DiscussionItem[] = saved.map((item) => ({ ...item, isPrompt: false }));
    const prompts: DiscussionItem[] = DISCUSSION_PROMPTS.map((prompt) => ({ id: prompt.id, title: prompt.title, body: "An African Sports Hub editorial topic for the community. This is a discussion starter, not a member-submitted post.", category: prompt.category, authorName: "African Sports Hub", createdAt: "", commentCount: 0, reactionCount: 0, isPrompt: true }));
    return [...live, ...prompts].filter((item) => category === "All sports" || item.category.toLowerCase() === category.toLowerCase());
  }, [threads.data, category]);
  const activePolls = pollViews.filter((poll) => poll.status === "active").sort((a, b) => b.totalVotes - a.totalVotes);
  const archivedPolls = pollViews.filter((poll) => poll.status === "completed");
  const signedIn = Boolean(auth.data);
  return <div className="page-wrap arena-page"><div className="shell-width"><div className="arena-page-head"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "The Arena" }]} /><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />THE COMMUNITY ARENA</div><h1>Your vote.<br /><em>Your view.</em></h1><p>Back your opinion, browse discussions and talk sport with people across the continent. Polls are open to all. Signing in is required to post, comment, react or maintain a profile.</p><div className="arena-safety"><ShieldAlert size={15} />Respect the sport. Respect each other.</div></div>
    <div className="arena-tabs" role="tablist"><button role="tab" aria-selected={tab === "Polls"} className={tab === "Polls" ? "active" : ""} onClick={() => setTab("Polls")}><Vote size={16} />Polls <span>{activePolls.length}</span></button><button role="tab" aria-selected={tab === "Discussions"} className={tab === "Discussions" ? "active" : ""} onClick={() => setTab("Discussions")}><MessageCircle size={16} />Discussions <span>{threadItems.length}</span></button><div className="arena-tab-hint">No account needed to browse or vote</div></div>
    {tab === "Polls" && <section className="polls-area"><div className="polls-intro"><div><span className="eyebrow"><span className="eyebrow-mark" />ACTIVE POLLS</span><h2>Make your voice count.</h2><p>Most-participated polls appear first; each total comes from recorded votes.</p></div><span className="poll-privacy-note">One vote per poll · Results after voting</span></div>{polls.error && <div className="load-error">Live poll results are temporarily unavailable; you can still browse the questions.</div>}<div className="polls-grid">{activePolls.map((poll) => <PollCard key={poll.id} poll={poll} refresh={() => polls.refetch()} />)}</div><div className="poll-history"><div><span className="eyebrow"><span className="eyebrow-mark" />POLL ARCHIVE</span><h2>Past polls. Results included.</h2><p>Only authentic votes are counted. Moderators can close a poll when voting ends.</p></div><div className="poll-archive-list">{archivedPolls.length ? archivedPolls.map((poll) => <div key={poll.id}><Tag>{poll.category}</Tag><b>{poll.question}</b><span>{poll.totalVotes} votes</span><details><summary>View results</summary>{poll.options.map((option) => <span key={option.optionId}>{option.option}: {option.percentage}% ({option.votes})</span>)}</details></div>) : <div className="archive-empty"><span>0</span><p>No polls have been closed yet. Completed polls and their real results will appear here.</p></div>}</div></div>{isAdmin && <ModeratorTools mode="polls" polls={pollViews} refreshPolls={() => polls.refetch()} refreshDiscussions={() => threads.refetch()} />}<div className="poll-disclaimer">Polls on this page are community opinion prompts, not scientific surveys.</div></section>}
    {tab === "Discussions" && <section className="discussions-area"><div className="discussion-section-head"><div><span className="eyebrow"><span className="eyebrow-mark" />COMMUNITY DISCUSSIONS</span><h2>Open conversation.</h2><p>Member posts rank by real comments and reactions. Editorial conversation starters are labelled.</p></div><button className="button-dark" onClick={() => { if (!signedIn) { toast.info("Sign in to start a discussion."); beginSignIn(); return; } setShowNew(true); }}><Send size={14} />Start a discussion</button></div>{threads.isLoading && <div className="loading-state">Loading conversations…</div>}{threads.isError && <div className="load-error">Community posts are temporarily unavailable. The editorial discussion prompts remain open to browse.</div>}{showNew && <NewDiscussionForm onClose={() => setShowNew(false)} onCreated={() => threads.refetch()} />}{isAdmin && <ModeratorTools mode="reports" polls={pollViews} refreshPolls={() => polls.refetch()} refreshDiscussions={() => threads.refetch()} />}<div className="discussion-filter-row"><div className="eyebrow"><span className="eyebrow-mark" />BROWSE BY SPORT</div><div className="filter-pills">{categories.map((item) => <button key={item} type="button" className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="discussion-grid">{threadItems.map((item) => <DiscussionCard key={String(item.id)} item={item} signedIn={signedIn} refetch={() => threads.refetch()} />)}</div>{threadItems.length === 0 && <div className="archive-empty"><p>No conversations in this category yet.</p><button onClick={() => setCategory("All sports")}>Browse all conversations</button></div>}<div className="community-join"><div><span className="eyebrow"><span className="eyebrow-mark" />YOUR ACCOUNT, YOUR VOICE</span><h2>Ready to put a thought in play?</h2><p>Create a discussion, comment and build a profile with a real account.</p></div><button className="button-primary" onClick={beginSignIn}>Sign in / Register <ArrowRight size={15} /></button></div></section>}
    {tab === "Polls" && <section className="trending-community"><div><span className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />CONVERSATION STARTERS</span><h2>Which stories should get the headline?</h2><p>Editorial prompts—no member activity is implied.</p></div>{DISCUSSION_PROMPTS.slice(0, 3).map((prompt, index) => <button key={prompt.id} className="trending-community-link" onClick={() => { setTab("Discussions"); setCategory(prompt.category); }}><span>0{index + 1} &nbsp; {prompt.category}</span><b>{prompt.title}</b><ArrowUpRight size={17} /></button>)}</section>}
    <div className="arena-back"><Link href="/">← Back to African Sports Hub</Link></div>
  </div></div>;
}
