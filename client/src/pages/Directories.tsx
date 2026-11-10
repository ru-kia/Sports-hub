import { useMemo, useState, type ReactNode } from "react";
import { ArrowDownWideNarrow, ArrowRight, ArrowUpRight, CalendarDays, MapPin, Search, Trophy } from "lucide-react";
import { Link } from "wouter";
import { ATHLETES, CATEGORIES, COUNTRIES, EVENTS, getSportingEventStatus, SPORTS, STORIES } from "@shared/content";
import { Breadcrumbs, Photo, SectionHeading, Tag } from "@/components/Editorial";

function DirectoryLead({ kicker, title, summary }: { kicker: string; title: ReactNode; summary: string }) {
  return <div className="directory-lead"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: kicker }]} /><div className="eyebrow"><span className="eyebrow-mark" />{kicker.toUpperCase()}</div><h1>{title}</h1><p>{summary}</p></div>;
}

function FilterPills({ values, value, onChange }: { values: string[]; value: string; onChange: (value: string) => void }) {
  return <div className="filter-pills" role="group" aria-label="Filter results">{values.map((item) => <button key={item} className={value === item ? "selected" : ""} onClick={() => onChange(item)} type="button">{item}</button>)}</div>;
}

function EmptyResults({ title = "No matches yet", description = "Try another filter or search term." }: { title?: string; description?: string }) {
  return <div className="empty-results"><Search size={19} /><h3>{title}</h3><p>{description}</p></div>;
}

export function SportsPage() {
  return <div className="page-wrap">
    <div className="shell-width"><DirectoryLead kicker="The sports directory" title={<>Find your <em>next favourite.</em></>} summary="Thirteen disciplines, each with its own story. Explore the people, major competitions and achievements behind African sports." />
      <div className="directory-note"><span className="sample-dot" />Coverage is designed to give more than one sport a place in the conversation.</div>
      <div className="sports-directory-grid">{SPORTS.map((sport, index) => <Link key={sport.id} href={`/sports/${sport.id}`} className={`sport-directory-card ${index % 5 === 0 ? "sport-card-feature" : ""}`}><div className="sport-directory-image"><Photo src={sport.image} alt={sport.imageAlt} /><span className="sport-card-count">{String(index + 1).padStart(2, "0")}</span><span className="sport-image-arrow"><ArrowUpRight size={18} /></span></div><div className="sport-directory-copy"><div className="eyebrow">DISCOVER THE SPORT</div><h2>{sport.name}</h2><p>{sport.short}</p><span>Open discipline <ArrowRight size={14} /></span></div></Link>)}</div>
    </div>
  </div>;
}

function StoryCard({ story, index = 0 }: { story: (typeof STORIES)[number]; index?: number }) {
  return <Link href={`/news/${story.id}`} className="story-card"><div className="story-card-image"><Photo src={story.image} alt={story.imageAlt} /><span className="story-card-number">{String(index + 1).padStart(2, "0")}</span></div><div className="story-card-content"><div className="story-meta"><span>{story.category}</span><i />{story.date}</div><h3>{story.title}</h3><p>{story.excerpt}</p><div className="story-card-bottom"><span>{story.author}</span>{story.sample ? <Tag>Sample</Tag> : story.sourceUrl ? <Tag tone="dark">Sourced</Tag> : null}<ArrowUpRight size={16} /></div></div></Link>;
}

export function NewsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => STORIES.filter((story) => (category === "All" || story.category.toLowerCase() === category.toLowerCase()) && `${story.title} ${story.excerpt} ${story.category}`.toLowerCase().includes(query.trim().toLowerCase())), [category, query]);
  const lead = STORIES[0]!;
  return <div className="page-wrap">
    <div className="shell-width"><DirectoryLead kicker="Newsroom" title={<>Stories with <em>more in play.</em></>} summary="Explore sample features, perspectives and verified competition updates across African sport. Sample articles are clearly labelled; official results link to their source." />
      <div className="news-feature-banner"><Link href={`/news/${lead.id}`} className="news-feature-photo"><Photo src={lead.image} alt={lead.imageAlt} /><span className="news-image-flag">01 &nbsp; / &nbsp; FEATURED SAMPLE</span></Link><div className="news-feature-copy"><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />EDITORIAL SPOTLIGHT</div><div className="story-meta"><span>{lead.category}</span><i />{lead.date}</div><h2>{lead.title}</h2><p>{lead.excerpt}</p><div className="sample-note inline-note"><span className="sample-dot" />Demonstration copy—not live reporting</div><Link className="text-link" href={`/news/${lead.id}`}>Read the feature <ArrowRight size={15} /></Link></div></div>
      <div className="news-tools"><div className="news-filter-heading"><div className="eyebrow"><span className="eyebrow-mark" />ALL THE STORIES</div><span>{filtered.length} {filtered.length === 1 ? "story" : "stories"}</span></div><div className="news-filter-row"><div className="news-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search headlines or topics" aria-label="Filter news headlines" /></div><FilterPills values={CATEGORIES} value={category} onChange={setCategory} /></div></div>
      <div className="story-grid">{filtered.map((story, index) => <StoryCard key={story.id} story={story} index={index} />)}</div>
      {filtered.length === 0 && <EmptyResults title="No stories in this view" description="There are no stories in that category with your current filters. Choose another category to continue." />}
      <section className="trending-strip"><div className="trending-strip-title"><Tag tone="amber">EDITOR'S PICKS</Tag><h2>In focus across sports.</h2><p>A mix of labelled sample features and source-linked competition records.</p></div>{STORIES.slice(1, 4).map((story) => <Link key={story.id} className="trending-link" href={`/news/${story.id}`}><span>{story.category}</span><b>{story.title}</b><ArrowUpRight size={16} /></Link>)}</section>
    </div>
  </div>;
}

export function AthletesPage() {
  const [sport, setSport] = useState("All sports");
  const [country, setCountry] = useState("All countries");
  const [query, setQuery] = useState("");
  const sports = ["All sports", ...Array.from(new Set(ATHLETES.map((athlete) => athlete.sport))).sort()];
  const countries = ["All countries", ...Array.from(new Set(ATHLETES.map((athlete) => athlete.country))).sort()];
  const result = useMemo(() => ATHLETES.filter((athlete) => (sport === "All sports" || athlete.sport === sport) && (country === "All countries" || athlete.country === country) && `${athlete.name} ${athlete.sport} ${athlete.country} ${athlete.countryLabel ?? ""} ${athlete.role}`.toLowerCase().includes(query.trim().toLowerCase())), [sport, country, query]);
  return <div className="page-wrap"><div className="shell-width"><DirectoryLead kicker="Athlete directory" title={<>The people who <em>make the moment.</em></>} summary="Established African athletes and verified career highlights, with the evidence linked on each profile. Browse by sport or country." />
    <div className="athlete-directory-note"><span className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />RECOGNISED ATHLETES</span><p>This is a directory of established athletes—not an athlete registration or talent-submission form. Stories and achievements link to their sports-body or competition source.</p></div>
    <div className="directory-controls athlete-filters"><div className="news-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an athlete" aria-label="Search athletes" /></div><label><span>SPORT</span><select value={sport} onChange={(event) => setSport(event.target.value)}>{sports.map((item) => <option key={item}>{item}</option>)}</select></label><label><span>COUNTRY</span><select value={country} onChange={(event) => setCountry(event.target.value)}>{countries.map((item) => <option key={item}>{item}</option>)}</select></label><span className="result-count">{result.length} PROFILES</span></div>
    <div className="athlete-directory-grid">{result.map((athlete, index) => <Link key={athlete.id} href={`/athletes/${athlete.id}`} className="athlete-card"><div className="athlete-card-photo"><Photo src={athlete.image} alt={athlete.imageAlt} /><span className="athlete-card-index">{String(index + 1).padStart(2, "0")}</span><span className="athlete-photo-credit">{athlete.imageCredit}</span></div><div className="athlete-card-copy"><span className="athlete-card-country">{athlete.flag} {athlete.countryLabel ?? athlete.country} <i /> {athlete.sport}</span><h2>{athlete.name}</h2><p>{athlete.role}</p><span className="athlete-card-achievement">{athlete.achievements[0]}</span><span className="card-read">View verified profile <ArrowRight size={14} /></span></div></Link>)}</div>
    {result.length === 0 && <EmptyResults title="No athlete profile matches" description="Try a different sport, country or name." />}
  </div></div>;
}

export function CountriesPage() {
  const [region, setRegion] = useState("All regions");
  const [query, setQuery] = useState("");
  const regions = ["All regions", ...Array.from(new Set(COUNTRIES.map((country) => country.region))).sort()];
  const result = COUNTRIES.filter((country) => (region === "All regions" || country.region === region) && `${country.name} ${country.region} ${country.sports.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="page-wrap"><div className="shell-width"><DirectoryLead kicker="Countries" title={<>Many countries.<br /><em>Many sporting identities.</em></>} summary="Explore athlete stories, sporting disciplines and sourced achievements from across Africa. Each country profile begins with verified examples." />
    <div className="country-directory-banner"><span>ONE CONTINENT</span><b>{String(COUNTRIES.length).padStart(2, "0")}</b><span>SOURCED PROFILES TO EXPLORE</span><i /><p>More country profiles will be added as reliable athlete and competition coverage is verified.</p></div>
    <div className="directory-controls country-controls"><div className="news-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a country or sport" aria-label="Search countries" /></div><FilterPills values={regions} value={region} onChange={setRegion} /></div>
    <div className="country-directory-grid">{result.map((country, index) => <Link key={country.id} href={`/countries/${country.id}`} className="country-card"><div className="country-card-photo"><Photo src={country.image} alt={country.imageAlt} /><span className="country-card-index">0{index + 1}</span><span className="country-card-flag" aria-label={`${country.name} flag`}>{country.flag}</span></div><div className="country-card-copy"><span className="eyebrow">{country.region.toUpperCase()}</span><h2>{country.name}</h2><p>{country.introduction}</p><div className="country-card-sports">{country.sports.slice(0, 3).map((item) => <i key={item}>{item}</i>)}</div><span className="card-read">Explore profile <ArrowRight size={14} /></span></div></Link>)}</div>
  </div></div>;
}

function EventCard({ event, index }: { event: (typeof EVENTS)[number]; index: number }) {
  const status = getSportingEventStatus(event);
  return <article className="event-card"><div className="event-card-date"><CalendarDays size={18} /><span>{event.date}</span><small>{String(index + 1).padStart(2, "0")}</small></div><div className="event-card-content"><div className="event-card-meta"><Tag tone={status === "completed" ? "dark" : "amber"}>{event.sport}</Tag><span className={`event-status status-${status}`}>{status === "upcoming" ? "UPCOMING" : status === "in-progress" ? "IN PROGRESS" : "COMPLETED"}</span></div><h2>{event.name}</h2><p className="event-location"><MapPin size={14} />{event.location}</p><p className="event-details-copy">{event.details}</p>{event.participants && <p className="event-participants"><b>Teams:</b> {event.participants}</p>}{event.result && <div className="event-result"><Trophy size={16} /><span><b>Result</b>{event.result}</span></div>}<a className="source-link" href={event.sourceUrl} target="_blank" rel="noreferrer">Source: {event.sourceTitle} <ArrowUpRight size={13} /></a>{event.dateSourceUrl && event.dateSourceTitle && <a className="source-link event-date-source" href={event.dateSourceUrl} target="_blank" rel="noreferrer">Official schedule: {event.dateSourceTitle} <ArrowUpRight size={13} /></a>}</div><span className="event-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></article>;
}

export function EventsPage() {
  const statusByView = { Upcoming: "upcoming", "In progress": "in-progress", Completed: "completed" } as const;
  const [view, setView] = useState<keyof typeof statusByView>("Upcoming");
  const events = EVENTS.filter((item) => getSportingEventStatus(item) === statusByView[view]);
  return <div className="page-wrap"><div className="shell-width"><DirectoryLead kicker="Events & competitions" title={<>Every game has <em>a date.</em></>} summary="A calendar of African competition and the international stages where African athletes compete. Published schedules and results link to their official organizers." />
    <div className="event-directory-head"><div className="event-view-tabs" role="tablist" aria-label="Event status">{(["Upcoming", "In progress", "Completed"] as const).map((item) => <button key={item} role="tab" aria-selected={view === item} className={view === item ? "selected" : ""} onClick={() => setView(item)}>{item}<span>{EVENTS.filter((event) => getSportingEventStatus(event) === statusByView[item]).length.toString().padStart(2, "0")}</span></button>)}</div><div className="event-disclaimer"><ArrowDownWideNarrow size={14} />Dates and host details subject to organizer updates.</div></div>
    <div className="event-list">{events.map((event, index) => <EventCard key={event.id} event={event} index={index} />)}</div>
    {events.length === 0 && <EmptyResults title="No events in this view yet" description="The calendar will grow as verified dates and results become available." />}
    <div className="source-note">Always confirm travel, ticketing and match details with the official organizer.</div>
  </div></div>;
}

export function SearchPage() {
  const [location] = useState(() => typeof window !== "undefined" ? window.location.search : "");
  const [query, setQuery] = useState(() => new URLSearchParams(location).get("q") ?? "");
  const term = query.trim().toLowerCase();
  const matches = term ? [
    ...SPORTS.filter((item) => `${item.name} ${item.short} ${item.description}`.toLowerCase().includes(term)).map((item) => ({ type: "SPORT", title: item.name, description: item.short, image: item.image, alt: item.imageAlt, href: `/sports/${item.id}` })),
    ...ATHLETES.filter((item) => `${item.name} ${item.country} ${item.countryLabel ?? ""} ${item.sport} ${item.role} ${item.achievements.join(" ")}`.toLowerCase().includes(term)).map((item) => ({ type: "ATHLETE", title: item.name, description: `${item.flag} ${item.countryLabel ?? item.country} · ${item.sport} · ${item.achievements[0]}`, image: item.image, alt: item.imageAlt, href: `/athletes/${item.id}` })),
    ...COUNTRIES.filter((item) => `${item.name} ${item.region} ${item.sports.join(" ")}`.toLowerCase().includes(term)).map((item) => ({ type: "COUNTRY", title: `${item.flag} ${item.name}`, description: item.introduction, image: item.image, alt: item.imageAlt, href: `/countries/${item.id}` })),
    ...STORIES.filter((item) => `${item.title} ${item.excerpt} ${item.category} ${item.body.join(" ")}`.toLowerCase().includes(term)).map((item) => ({ type: item.sample ? "SAMPLE STORY" : "NEWS", title: item.title, description: item.excerpt, image: item.image, alt: item.imageAlt, href: `/news/${item.id}` })),
    ...EVENTS.filter((item) => `${item.name} ${item.sport} ${item.location} ${item.details} ${item.result ?? ""}`.toLowerCase().includes(term)).map((item) => ({ type: "EVENT", title: item.name, description: `${item.date} · ${item.location}`, image: "", alt: "", href: "/events" })),
  ] : [];
  return <div className="page-wrap"><div className="shell-width"><DirectoryLead kicker="Search" title={<>Find what is <em>in play.</em></>} summary="Search across sports, stories, athlete profiles, country pages and competitions." />
    <form className="large-search" onSubmit={(event) => event.preventDefault()}><Search size={21} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try netball, Kenya or Faith Kipyegon" aria-label="Search the site" autoFocus /><span>{matches.length} RESULTS</span></form>
    {term && matches.length > 0 && <div className="search-results-list">{matches.map((match) => <Link key={`${match.type}-${match.href}-${match.title}`} href={match.href} className="search-result">{match.image && <Photo src={match.image} alt={match.alt} />}<div><span className="eyebrow">{match.type}</span><h2>{match.title}</h2><p>{match.description}</p></div><ArrowUpRight size={18} /></Link>)}</div>}
    {term && matches.length === 0 && <EmptyResults title="No search results yet" description="Check the spelling or try a sport, country or athlete name." />}
    {!term && <div className="search-suggestions"><p>START EXPLORING</p>{["Football", "Athletics", "Netball", "Women's Sports", "Kenya", "Upcoming competitions"].map((item) => <button key={item} onClick={() => setQuery(item)}>{item}<ArrowUpRight size={14} /></button>)}</div>}
  </div></div>;
}
