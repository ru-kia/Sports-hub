import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, MapPin, MessageCircle, Trophy, Vote } from "lucide-react";
import { Link } from "wouter";
import { ATHLETES, ATHLETE_HIGHLIGHTS, COUNTRIES, DISCUSSION_PROMPTS, EVENTS, POLLS, SPORTS, STORIES } from "@shared/content";
import { Photo, SectionHeading, Tag } from "@/components/Editorial";
import { trpc } from "@/lib/trpc";

const HERO_IMAGE = "/manus-storage/async-images/HqLzF9C0xMiE4tgKyCEzf4/image-1.webp";

export default function Home() {
  const pollQuery = trpc.community.polls.list.useQuery(undefined, { retry: false });
  const discussionQuery = trpc.community.discussions.list.useQuery(undefined, { retry: false });
  const lead = STORIES[0]!;
  const featureAthlete = ATHLETES[0]!;
  const spotCountry = COUNTRIES[0]!;
  const featuredStories = STORIES.slice(1, 4);
  const trendingStories = STORIES.filter((story) => !story.sample).slice(0, 3);
  const sportPreview = ["athletics", "basketball", "netball", "rugby", "swimming", "tennis", "volleyball", "handball"]
    .map((id) => SPORTS.find((item) => item.id === id)!)
    .filter(Boolean);
  const event = EVENTS.find((item) => item.status === "upcoming") ?? EVENTS[0]!;
  const dynamicPoll = pollQuery.data?.filter((item) => item.status === "active").sort((a, b) => b.totalVotes - a.totalVotes)[0];
  const poll = dynamicPoll ? {
    question: dynamicPoll.question,
    options: dynamicPoll.options.map((item) => item.option),
    totalVotes: dynamicPoll.totalVotes,
  } : { question: POLLS[0]!.question, options: POLLS[0]!.options, totalVotes: 0 };
  const trendingDiscussion = [...(discussionQuery.data ?? [])]
    .sort((a, b) => b.commentCount + b.reactionCount - (a.commentCount + a.reactionCount))[0];
  const eventDateParts = event.date.split(" ");
  const eventFirstDay = eventDateParts[0]?.split(/[–-]/)[0] ?? "TBA";
  const eventMonth = eventDateParts[1] ?? "DATE";
  const eventYear = eventDateParts[2] ?? "TO BE CONFIRMED";
  const spotlightAthletes = ATHLETES.filter((athlete) => ["achraf-hakimi", "amy-okonkwo", "mwai-kumwenda", "siya-kolisi"].includes(athlete.id));
  const prompt = DISCUSSION_PROMPTS[0]!;

  return <>
    <section className="hero-section">
      <div className="hero-art" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,18,31,.97) 0%, rgba(9,18,31,.85) 34%, rgba(9,18,31,.15) 100%), url("${HERO_IMAGE}")` }} />
      <div className="hero-lines" aria-hidden="true" />
      <div className="hero-content shell-width">
        <div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />SPORT IS BIGGER THAN ONE GAME</div>
        <h1>One continent.<br /><em>Countless sports.</em></h1>
        <p>African sport has a story in every lane, court and field. Discover the people and disciplines shaping it.</p>
        <div className="hero-actions"><Link className="button-primary" href="/sports">Explore sports <ArrowRight size={16} /></Link><Link className="button-outline" href="/news">Explore news <ArrowUpRight size={16} /></Link></div>
        <div className="hero-foot"><span><i />A continent in motion</span><span>One Community.</span></div>
      </div>
      <div className="hero-side-note"><span>01 — {String(SPORTS.length).padStart(2, "0")}</span><span>THE SPORTS EDITION</span></div>
    </section>

    <div className="ticker-wrap"><div className="ticker-inner"><span>ACROSS EVERY DISCIPLINE</span><i /> FOOTBALL <i /> ATHLETICS <i /> BASKETBALL <i /> NETBALL <i /> RUGBY <i /> SWIMMING <i /> TENNIS <i /> MORE TO DISCOVER <i /></div></div>

    <section className="section-block shell-width latest-section">
      <SectionHeading kicker="THE LATEST" title="Stories with more in play." description="Sample features are marked; competition results link to official records." href="/news" linkLabel="All stories" />
      <div className="lead-story-grid">
        <Link href={`/news/${lead.id}`} className="lead-story-card"><div className="lead-image-wrap"><Photo src={lead.image} alt={lead.imageAlt} /><span className="image-index">01</span><Tag tone="amber">Sample editorial</Tag></div><div className="lead-story-copy"><span className="story-category">{lead.category} <i /> {lead.date}</span><h3>{lead.title}</h3><p>{lead.excerpt}</p><span className="story-read">Read the story <ArrowRight size={15} /></span></div></Link>
        <div className="story-stack">{featuredStories.map((story, index) => <Link href={`/news/${story.id}`} className="story-row" key={story.id}><div className="story-row-image"><Photo src={story.image} alt={story.imageAlt} /><span>0{index + 2}</span></div><div className="story-row-copy"><div className="story-category">{story.category} <i /> {story.date}</div><h3>{story.title}</h3><p>{story.excerpt}</p><span className="story-arrow"><ArrowUpRight size={17} /></span></div></Link>)}<Link href="/news" className="more-stories">More from the newsroom <ArrowRight size={15} /></Link></div>
      </div>
      <div className="sample-note"><span className="sample-dot" />Sample features are clearly labelled; sourced competition reporting links to the organizer.</div>
    </section>

    <section className="trending-stories-section"><div className="shell-width"><SectionHeading kicker="TRENDING STORIES" title="Source-linked. Worth a closer look." description="Editor-curated archived results and milestones, not a live click-popularity ranking." href="/news" linkLabel="Explore all news" /><div className="trending-stories-list">{trendingStories.map((story, index) => <Link key={story.id} className="trending-story" href={`/news/${story.id}`}><div className="trending-story-image"><Photo src={story.image} alt={story.imageAlt} /><span>0{index + 1}</span></div><div className="trending-story-copy"><small>{story.category} <i /> {story.date}</small><h3>{story.title}</h3><p>{story.excerpt}</p><b>Read sourced story <ArrowRight size={14} /></b></div></Link>)}</div></div></section>

    <section className="sport-discovery-section">
      <div className="shell-width"><SectionHeading kicker="EXPLORE THE GAME" title="Not one sport. Every sport." description="Find a new favourite across Africa's courts, tracks, pitches, pools and rings." href="/sports" linkLabel="Open sports directory" />
        <div className="sport-rail">{sportPreview.map((sport, index) => <Link key={sport.id} href={`/sports/${sport.id}`} className="sport-tile"><div className="sport-tile-image"><Photo src={sport.image} alt={sport.imageAlt} /><span className="sport-count">{String(index + 1).padStart(2, "0")}</span></div><div className="sport-tile-name"><div><h3>{sport.name}</h3><p>{sport.short}</p></div><ArrowUpRight size={18} /></div></Link>)}</div>
        <Link href="/sports" className="sport-rail-cta">See all {SPORTS.length} disciplines <ArrowRight size={15} /></Link>
      </div>
    </section>

    <section className="section-block shell-width spotlight-section">
      <SectionHeading kicker="THE ATHLETE FILE" title="A legacy in every stride." description="Recognised athletes, the achievements that define them and the source behind every fact." href="/athletes" linkLabel="Meet the athletes" />
      <div className="athlete-feature-card"><div className="athlete-feature-photo"><Photo src={featureAthlete.image} alt={featureAthlete.imageAlt} /><div className="photo-credit">PHOTO: {featureAthlete.imageCredit}</div></div><div className="athlete-feature-content"><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />FEATURED ATHLETE</div><div className="athlete-country">{featureAthlete.flag} &nbsp; {featureAthlete.country} <span /> {featureAthlete.sport}</div><h3>{featureAthlete.name}</h3><p>{featureAthlete.introduction}</p><div className="athlete-achievement"><span className="achievement-index">01</span><span>{featureAthlete.achievements[0]}</span></div><div className="athlete-feature-actions"><Link href={`/athletes/${featureAthlete.id}`} className="button-dark">Explore profile <ArrowRight size={15} /></Link><a className="source-link" href={featureAthlete.sourceUrl} target="_blank" rel="noreferrer">Source: {featureAthlete.sourceTitle}</a></div><span className="athlete-big-number">01</span></div></div>
      <div className="athlete-mini-row">{ATHLETES.slice(1, 4).map((athlete) => <Link key={athlete.id} className="athlete-mini" href={`/athletes/${athlete.id}`}><Photo src={athlete.image} alt={athlete.imageAlt} /><span><small>{athlete.flag} {athlete.country} <i /> {athlete.sport}</small><b>{athlete.name}</b></span><ArrowUpRight size={17} /></Link>)}</div>
    </section>

    <section className="continental-spotlight-section">
      <div className="shell-width"><SectionHeading kicker="AFRICAN SPORTS SPOTLIGHT" title="Moments worth passing on." description="Source-linked achievements in football, basketball, netball and rugby—across countries and disciplines." href="/athletes" linkLabel="Explore all profiles" />
        <div className="continental-spotlight-grid">{spotlightAthletes.map((athlete, index) => {
          const achievement = athlete.achievements[0];
          const verified = ATHLETE_HIGHLIGHTS.find((item) => item.athlete === athlete.name);
          return <article className="continental-spotlight-card" key={athlete.id}><Link href={`/athletes/${athlete.id}`} className="continental-spotlight-image"><Photo src={athlete.image} alt={athlete.imageAlt} /><span>0{index + 1} / SPOTLIGHT</span></Link><div className="continental-spotlight-copy"><span className="story-category">{athlete.flag} {athlete.country} <i /> {athlete.sport}</span><h3>{athlete.name}</h3><p>{achievement}</p><div><a href={verified?.sourceUrl ?? athlete.sourceUrl} target="_blank" rel="noreferrer">Verified source <ArrowUpRight size={14} /></a><Link href={`/athletes/${athlete.id}`}>Profile <ArrowRight size={14} /></Link></div></div></article>;
        })}</div>
      </div>
    </section>

    <section className="country-spotlight-section">
      <div className="shell-width country-feature-row"><div className="country-picture"><Photo src={spotCountry.image} alt={spotCountry.imageAlt} /><span className="photo-marker">COUNTRY SPOTLIGHT &nbsp; / &nbsp; {spotCountry.flag}</span></div><div className="country-content"><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />{spotCountry.region.toUpperCase()}</div><h2>Made in<br /><em>{spotCountry.name}.</em></h2><p>{spotCountry.introduction}</p><div className="country-sports"><span>SPORTING IDENTITY</span><div>{spotCountry.sports.slice(0, 4).map((sport) => <i key={sport}>{sport}</i>)}</div></div><Link className="button-outline" href={`/countries/${spotCountry.id}`}>Explore {spotCountry.name} <ArrowRight size={15} /></Link></div><span className="country-outline" aria-hidden="true">{spotCountry.flag}</span></div>
    </section>

    <section className="section-block shell-width event-section">
      <div className="event-section-head"><SectionHeading kicker="MARK YOUR CALENDAR" title="The next big moments." description="Dates, venues and details linked to official organizers." href="/events" linkLabel="Full events calendar" /><div className="event-date-mark"><CalendarDays size={18} /><span>UP NEXT</span></div></div>
      <Link href="/events" className="event-feature"><div className="event-time"><span>{eventMonth.slice(0, 3).toUpperCase()}</span><b>{eventFirstDay}</b><small>{eventYear}</small></div><div className="event-info"><Tag tone="amber">{event.sport}</Tag><h3>{event.name}</h3><p><MapPin size={14} /> {event.location}</p><span className="event-details">{event.date} <i /> {event.details.slice(0, 110)}{event.details.length > 110 ? "…" : ""}</span></div><span className="event-arrow"><ArrowUpRight size={20} /></span></Link>
      <div className="event-secondary">{EVENTS.filter((item) => item.status === "upcoming").slice(1).map((item) => <Link href="/events" key={item.id} className="event-secondary-card"><span className="event-mini-date">{item.date}</span><b>{item.name}</b><span>{item.location}</span><ArrowUpRight size={16} /></Link>)}</div>
    </section>

    <section className="arena-preview-section"><div className="shell-width arena-preview-grid"><div className="arena-intro"><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />THE ARENA</div><h2>More than a<br /><em>spectator sport.</em></h2><p>Your vote. Your view. The conversation is open. Join fans across Africa and put your perspective in play.</p><Link className="button-primary" href="/arena">Enter The Arena <ArrowRight size={15} /></Link><div className="arena-activity"><Vote size={16} /><span>{pollQuery.isError ? "Community polls" : "Open polls"}</span><i /><MessageCircle size={16} /><span>Open conversations</span></div></div><div className="arena-poll-card"><div className="poll-card-top"><span className="poll-live"><i /> OPEN POLL</span><span>{dynamicPoll ? `${poll.totalVotes} VOTES` : "COMMUNITY POLL"}</span></div><h3>{poll.question}</h3><p>Have your say. Results appear after you vote.</p><div className="poll-preview-options">{poll.options.slice(0, 3).map((option) => <span key={option}>{option}</span>)}</div><Link href="/arena" className="poll-vote-link">Vote in the poll <ArrowRight size={15} /></Link><span className="poll-question-number">?</span></div><div className="arena-discussion-teaser"><span className="discussion-label">{trendingDiscussion ? "TRENDING MEMBER DISCUSSION" : "EDITORIAL DISCUSSION STARTER"}</span><b>{trendingDiscussion?.title ?? prompt.title}</b><span>{trendingDiscussion ? `${trendingDiscussion.reactionCount} reactions · ${trendingDiscussion.commentCount} comments` : "Browse public discussions and vote without an account."}</span><Link href="/arena">Join the conversation <ArrowRight size={15} /></Link></div></div></section>

    <section className="section-block shell-width closing-cta"><div><div className="eyebrow"><span className="eyebrow-mark" />A WIDER VIEW</div><h2>There is always<br /><em>more in play.</em></h2></div><div><p>One continent, countless disciplines. Meet the athletes, stories and communities bringing African sport to life.</p><Link href="/countries" className="text-link">Explore the countries <ArrowDownRight size={16} /></Link></div></section>
  </>;
}
