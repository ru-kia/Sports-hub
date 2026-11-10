import { useMemo, useState } from "react";
import { ArrowRight, MessageCircle, Vote } from "lucide-react";
import { Link } from "wouter";
import { DISCUSSION_PROMPTS, POLLS, SPORTS } from "@shared/content";
import { Breadcrumbs, Tag } from "@/components/Editorial";

type SavedVotes = Record<string, string>;
const LOCAL_VOTES_KEY = "african-sports-hub:local-poll-choices:v1";

function readSavedVotes(): SavedVotes {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(LOCAL_VOTES_KEY) ?? "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value as SavedVotes : {};
  } catch {
    return {};
  }
}

function PollCard({
  poll,
  savedOption,
  onSave,
}: {
  poll: (typeof POLLS)[number];
  savedOption?: string;
  onSave: (pollId: string, option: string) => void;
}) {
  const [selected, setSelected] = useState("");
  const savedChoice = savedOption && poll.options.includes(savedOption) ? savedOption : undefined;
  const choice = savedChoice ?? selected;

  return (
    <article className="poll-card">
      <div className="poll-card-head">
        <span className="poll-live"><i />STATIC QUESTION</span>
        <Tag>{poll.category}</Tag>
      </div>
      <h2>{poll.question}</h2>
      <p className="poll-description">Choose an answer. It stays in this browser and is not sent to a server.</p>
      <div className="poll-options" role="radiogroup" aria-label={poll.question}>
        {poll.options.map((option) => {
          const chosen = choice === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={chosen}
              className={`poll-option ${chosen ? "chosen" : ""} ${savedChoice ? "show-result" : ""}`}
              disabled={Boolean(savedChoice)}
              onClick={() => setSelected(option)}
            >
              <span className="poll-option-label">
                <i className="poll-radio">{chosen && <b />}</i>
                <span>{option}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="poll-card-footer">
        <span><Vote size={14} />{savedChoice ? "Saved in this browser only" : "No shared vote totals"}</span>
        {savedChoice ? (
          <span className="poll-thanks" aria-live="polite">Your choice: {savedChoice}</span>
        ) : (
          <button className="button-primary poll-submit" type="button" disabled={!selected} onClick={() => onSave(poll.id, selected)}>
            Save on this device <ArrowRight size={14} />
          </button>
        )}
      </div>
    </article>
  );
}

export default function ArenaPage() {
  const [tab, setTab] = useState<"Polls" | "Discussion prompts">("Polls");
  const [category, setCategory] = useState("All sports");
  const [savedVotes, setSavedVotes] = useState<SavedVotes>(readSavedVotes);
  const [storageUnavailable, setStorageUnavailable] = useState(false);

  const pollCategories = useMemo(() => ["All sports", ...new Set(POLLS.map((poll) => poll.category))], []);
  const promptCategories = useMemo(
    () => ["All sports", "Across sports", "Women's sports", ...SPORTS.map((sport) => sport.name)],
    [],
  );
  const visiblePolls = POLLS.filter((poll) => category === "All sports" || poll.category.toLowerCase() === category.toLowerCase());
  const visiblePrompts = DISCUSSION_PROMPTS.filter((prompt) => category === "All sports" || prompt.category.toLowerCase() === category.toLowerCase());
  const categories = tab === "Polls" ? pollCategories : promptCategories;

  const saveChoice = (pollId: string, option: string) => {
    const next = { ...savedVotes, [pollId]: option };
    setSavedVotes(next);
    try {
      window.localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(next));
    } catch {
      setStorageUnavailable(true);
    }
  };

  const selectTab = (next: "Polls" | "Discussion prompts") => {
    setTab(next);
    setCategory("All sports");
  };

  return (
    <div className="page-wrap arena-page">
      <div className="shell-width">
        <div className="arena-page-head">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "The Arena" }]} />
          <div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />THE ARENA · STATIC EDITION</div>
          <h1>Your view.<br /><em>Across the game.</em></h1>
          <p>Browse sports questions and editorial conversation starters, with no sign-in or personal details.</p>
          <div className="arena-privacy-note">This GitHub Pages site has no community backend: poll choices are saved only in this browser, with no shared totals. Discussion prompts are read-only; posts, comments and reactions are not collected.</div>
        </div>

        <div className="arena-tabs" role="tablist" aria-label="Arena content">
          <button role="tab" aria-selected={tab === "Polls"} className={tab === "Polls" ? "active" : ""} onClick={() => selectTab("Polls")}><Vote size={16} />Poll questions <span>{POLLS.length}</span></button>
          <button role="tab" aria-selected={tab === "Discussion prompts"} className={tab === "Discussion prompts" ? "active" : ""} onClick={() => selectTab("Discussion prompts")}><MessageCircle size={16} />Discussion prompts <span>{DISCUSSION_PROMPTS.length}</span></button>
          <div className="arena-tab-hint">Static · no accounts or public submissions</div>
        </div>

        {tab === "Polls" ? (
          <section className="polls-area" aria-label="Static sports poll questions">
            <div className="polls-intro">
              <div><span className="eyebrow"><span className="eyebrow-mark" />SPORTS QUESTIONS</span><h2>What would move the game forward?</h2><p>Explore prompts about basketball, women's sport, athletics, media, youth pathways and continental competitions.</p></div>
              <span className="poll-privacy-note">Browser-local choice · no community totals</span>
            </div>
            {storageUnavailable && <div className="static-arena-notice" role="status">Your browser blocked local storage, so a choice will last only until this page is closed.</div>}
            <div className="discussion-filter-row">
              <div className="eyebrow"><span className="eyebrow-mark" />FILTER BY SPORT</div>
              <div className="filter-pills">{categories.map((item) => <button key={item} type="button" className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
            </div>
            <div className="polls-grid">{visiblePolls.map((poll) => <PollCard key={poll.id} poll={poll} savedOption={savedVotes[poll.id]} onSave={saveChoice} />)}</div>
            {visiblePolls.length === 0 && <div className="archive-empty"><p>No poll questions are listed for this category yet.</p><button type="button" onClick={() => setCategory("All sports")}>Browse all questions</button></div>}
            <div className="static-arena-notice">Saved choices never leave your browser and are not combined with other visitors' responses. No percentages or vote totals are shown because this site has no shared voting service.</div>
          </section>
        ) : (
          <section className="discussions-area" aria-label="Editorial discussion prompts">
            <div className="discussion-section-head"><div><span className="eyebrow"><span className="eyebrow-mark" />EDITORIAL TOPICS</span><h2>Questions worth exploring.</h2><p>These are conversation starters curated by African Sports Hub, not live posts from visitors.</p></div></div>
            <div className="discussion-filter-row">
              <div className="eyebrow"><span className="eyebrow-mark" />BROWSE BY SPORT</div>
              <div className="filter-pills">{categories.map((item) => <button key={item} type="button" className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
            </div>
            <div className="discussion-grid">
              {visiblePrompts.map((prompt, index) => (
                <article className="discussion-card" key={prompt.id}>
                  <div className="discussion-card-top"><Tag>{prompt.category}</Tag><span>EDITORIAL PROMPT · 0{index + 1}</span></div>
                  <h3>{prompt.title}</h3>
                  <p className="discussion-body">A topic from the African Sports Hub editorial desk. The static website does not publish visitor posts or collect comments.</p>
                  <div className="discussion-byline"><span className="discussion-avatar">A</span><span>African Sports Hub editorial</span></div>
                  <div className="discussion-actions"><span><MessageCircle size={15} />Static topic</span><Link href="/sports" className="quiet-button">Explore sports <ArrowRight size={14} /></Link></div>
                </article>
              ))}
            </div>
            {visiblePrompts.length === 0 && <div className="archive-empty"><p>No prompts in this category yet.</p><button type="button" onClick={() => setCategory("All sports")}>Browse all prompts</button></div>}
            <div className="static-arena-notice">Discussion browsing is read-only. This static edition does not accept posts, comments, reactions, reports or moderation submissions.</div>
          </section>
        )}

        <div className="arena-back"><Link href="/">← Back to African Sports Hub</Link></div>
      </div>
    </div>
  );
}
