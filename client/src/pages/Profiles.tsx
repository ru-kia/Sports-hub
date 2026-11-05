import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Globe2, Medal, MessageCircle, ShieldCheck, Sparkles, Trophy, Users } from "lucide-react";
import { Link, useRoute } from "wouter";
import { ATHLETE_HIGHLIGHTS, ATHLETES, COUNTRIES, EVENTS, SPORTS, STORIES, getAthlete, getCountry, getSport, getStory } from "@shared/content";
import { Breadcrumbs, Photo, SectionHeading, Tag } from "@/components/Editorial";
import NotFound from "@/pages/NotFound";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { toast } from "sonner";

function ProfileHero({ image, alt, label, title, description, meta, sourceUrl, sourceTitle }: { image: string; alt: string; label: string; title: ReactNode; description: string; meta: string; sourceUrl?: string; sourceTitle?: string }) {
  return <section className="profile-hero shell-width"><div className="profile-hero-photo"><Photo src={image} alt={alt} loading="eager" /><span className="profile-photo-label">{label}</span></div><div className="profile-hero-copy"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label }]} /><div className="eyebrow"><span className="eyebrow-mark" />{label.toUpperCase()}</div><span className="profile-meta">{meta}</span><h1>{title}</h1><p>{description}</p>{sourceUrl && <a className="source-link" href={sourceUrl} target="_blank" rel="noreferrer">Verified source: {sourceTitle} <ArrowUpRight size={13} /></a>}</div></section>;
}

function PageLead({ kicker, title, summary }: { kicker: string; title: ReactNode; summary: string }) {
  return <div className="directory-lead"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: kicker }]} /><div className="eyebrow"><span className="eyebrow-mark" />{kicker.toUpperCase()}</div><h1>{title}</h1><p>{summary}</p></div>;
}

function AthleteCard({ athlete }: { athlete: (typeof ATHLETES)[number] }) {
  return <Link href={`/athletes/${athlete.id}`} className="athlete-card small-athlete-card"><div className="athlete-card-photo"><Photo src={athlete.image} alt={athlete.imageAlt} /><span className="athlete-photo-credit">{athlete.imageCredit}</span></div><div className="athlete-card-copy"><span className="athlete-card-country">{athlete.flag} {athlete.country} <i /> {athlete.sport}</span><h2>{athlete.name}</h2><span className="athlete-card-achievement">{athlete.achievements[0]}</span><span className="card-read">View profile <ArrowRight size={14} /></span></div></Link>;
}

export function SportDetailPage() {
  const [, params] = useRoute("/sports/:slug");
  const sport = getSport(params?.slug ?? "");
  if (!sport) return <NotFound />;
  const athleteProfiles = ATHLETES.filter((athlete) => athlete.sport.toLowerCase() === sport.name.toLowerCase() || (sport.id === "other" && athlete.sport === "Other Sports"));
  const highlight = ATHLETE_HIGHLIGHTS.find((item) => item.sport.toLowerCase() === sport.name.toLowerCase() || (sport.id === "other" && item.sport === "Golf"));
  const stories = STORIES.filter((story) => story.category.toLowerCase() === sport.name.toLowerCase());
  const event = EVENTS.find((item) => item.sport.toLowerCase() === sport.name.toLowerCase());
  return <div className="page-wrap">
    <ProfileHero image={sport.image} alt={sport.imageAlt} label={sport.name} title={sport.name} description={sport.description} meta={`DISCIPLINE ${String(SPORTS.findIndex((item) => item.id === sport.id) + 1).padStart(2, "0")} / ${SPORTS.length}`} />
    <div className="shell-width sport-detail-content"><section className="sport-intro-panel"><div><div className="eyebrow"><span className="eyebrow-mark" />THE SPORT IN AFRICA</div><h2>{sport.short}</h2></div><p>{sport.presence}</p></section>
      {highlight && <section className="achievement-banner"><span className="achievement-medal"><Medal size={22} /></span><div><span className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />NOTABLE AFRICAN ACHIEVEMENT</span><h2>{highlight.athlete} <small>· {highlight.country}</small></h2><p>{highlight.achievement}</p><a className="source-link" href={highlight.sourceUrl} target="_blank" rel="noreferrer">Source: {highlight.sourceTitle} <ArrowUpRight size={13} /></a></div></section>}
      <section className="sport-competitions"><div className="eyebrow"><span className="eyebrow-mark" />MAJOR COMPETITIONS</div><div className="competition-tags">{sport.competitions.map((name) => <span key={name}><Trophy size={15} />{name}</span>)}</div></section>
      <section className="section-block compact-section"><SectionHeading kicker="PEOPLE TO FOLLOW" title={`Athletes in ${sport.name}.`} description="Profiles focus on established athletes and link to the source behind their achievements." href="/athletes" linkLabel="All athletes" /><div className="small-athlete-grid">{athleteProfiles.map((athlete) => <AthleteCard key={athlete.id} athlete={athlete} />)}</div></section>
      <section className="sport-related"><div className="sport-related-copy"><div className="eyebrow"><span className="eyebrow-mark" />IN THE CALENDAR</div><h2>Next up in {sport.name}.</h2><p>{event ? `${event.name} · ${event.date}` : "Follow the published competition calendar and confirm dates with the event organizer."}</p><Link className="text-link" href="/events">See the event calendar <ArrowRight size={15} /></Link></div><div className="sport-related-copy"><div className="eyebrow"><span className="eyebrow-mark" />RELATED STORIES</div><h2>More than results.</h2>{stories.length ? stories.map((story) => <Link className="related-story-link" key={story.id} href={`/news/${story.id}`}>{story.title}<ArrowUpRight size={15} /></Link>) : <p>Verified reporting will appear here as the editorial library grows. Browse all sample stories in News.</p>}<Link className="text-link" href="/news">Visit the newsroom <ArrowRight size={15} /></Link></div></section>
      <Link className="back-link" href="/sports">← Back to all sports</Link>
    </div>
  </div>;
}

export function AthleteDetailPage() {
  const [, params] = useRoute("/athletes/:slug");
  const athlete = getAthlete(params?.slug ?? "");
  if (!athlete) return <NotFound />;
  const country = COUNTRIES.find((item) => item.id === athlete.country.toLowerCase().replaceAll(" ", "-"));
  return <div className="page-wrap"><ProfileHero image={athlete.image} alt={athlete.imageAlt} label="Athlete profile" title={athlete.name} description={athlete.introduction} meta={`${athlete.flag} ${athlete.country}  /  ${athlete.sport}  /  ${athlete.role}`} sourceUrl={athlete.sourceUrl} sourceTitle={athlete.sourceTitle} />
    <div className="shell-width athlete-detail-content"><div className="athlete-profile-columns"><div className="athlete-bio-panel"><div className="eyebrow"><span className="eyebrow-mark" />CAREER HIGHLIGHTS</div><h2>A record built in competition.</h2><p>{athlete.introduction}</p><ul className="achievement-list">{athlete.achievements.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>)}</ul><a className="source-link" href={athlete.sourceUrl} target="_blank" rel="noreferrer">Read: {athlete.sourceTitle} <ArrowUpRight size={13} /></a><span className="athlete-photo-attribution">Photo credit: {athlete.imageCredit}{athlete.id === "achraf-hakimi" ? <> · Bryan Berlin / Wikimedia Commons · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></> : null}</span></div><aside className="athlete-fact-card"><span className="fact-card-index">THE ATHLETE FILE</span><div className="athlete-fact-flag">{athlete.flag}</div><h3>{athlete.country}</h3><p>{athlete.sport}</p><div className="fact-row"><span>DISCIPLINE</span><b>{athlete.sport}</b></div><div className="fact-row"><span>KNOWN FOR</span><b>{athlete.role}</b></div><Link href={country ? `/countries/${country.id}` : "/countries"} className="text-link">{country ? "Explore country profile" : "Explore countries"}<ArrowRight size={14} /></Link></aside></div>
      <section className="related-athletes"><SectionHeading kicker="ACROSS THE CONTINENT" title="More athlete profiles." href="/athletes" linkLabel="All profiles" /><div className="small-athlete-grid">{ATHLETES.filter((item) => item.id !== athlete.id).slice(0, 4).map((item) => <AthleteCard key={item.id} athlete={item} />)}</div></section>
    </div>
  </div>;
}

export function CountryDetailPage() {
  const [, params] = useRoute("/countries/:slug");
  const country = getCountry(params?.slug ?? "");
  if (!country) return <NotFound />;
  const countryAthletes = country.athleteIds.map((id) => getAthlete(id)).filter((athlete): athlete is NonNullable<typeof athlete> => Boolean(athlete));
  const relatedStories = STORIES.filter((story) => countryAthletes.some((athlete) => story.category.toLowerCase() === athlete.sport.toLowerCase())).slice(0, 2);
  const relatedEvents = EVENTS.filter((event) => `${event.location} ${event.participants ?? ""} ${event.result ?? ""}`.toLowerCase().includes(country.name.toLowerCase())).slice(0, 2);
  return <div className="page-wrap"><ProfileHero image={country.image} alt={country.imageAlt} label="Country profile" title={<>{country.flag} {country.name}</>} description={country.introduction} meta={country.region} sourceUrl={country.sourceUrl.startsWith("http") ? country.sourceUrl : undefined} sourceTitle={country.sourceTitle} />
    <div className="shell-width country-detail-content"><section className="country-sports-panel"><div className="eyebrow"><span className="eyebrow-mark" />SPORTING IDENTITY</div><h2>Popular disciplines</h2><div className="competition-tags">{country.sports.map((sport) => <Link href={`/sports/${sport.toLowerCase().replaceAll(" ", "-")}`} key={sport}><Globe2 size={14} />{sport}</Link>)}</div></section>
      <section className="country-achievement"><div><span className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />NATIONAL SPOTLIGHT</span><h2>On the record.</h2><p>{country.achievements[0]}</p>{country.sourceUrl.startsWith("http") && <a className="source-link" href={country.sourceUrl} target="_blank" rel="noreferrer">Source: {country.sourceTitle} <ArrowUpRight size={13} /></a>}</div><Trophy size={40} /></section>
      <section className="country-athletes"><SectionHeading kicker="PEOPLE TO FOLLOW" title={`Athletes from ${country.name}.`} /><div className="small-athlete-grid">{countryAthletes.map((athlete) => <AthleteCard key={athlete.id} athlete={athlete} />)}</div></section>
      <section className="country-related-grid"><div><div className="eyebrow"><span className="eyebrow-mark" />RELATED STORIES</div><h2>More in the newsroom.</h2>{relatedStories.length ? relatedStories.map((story) => <Link className="related-story-link" href={`/news/${story.id}`} key={story.id}>{story.title}<ArrowUpRight size={15} /></Link>) : <p>More sourced stories will be added as editorial coverage expands.</p>}</div><div><div className="eyebrow"><span className="eyebrow-mark" />NOTABLE EVENTS</div><h2>In competition.</h2>{relatedEvents.map((event) => <Link className="related-story-link" href="/events" key={event.id}>{event.name}<span>{event.date}</span><ArrowUpRight size={15} /></Link>)}{relatedEvents.length === 0 && <p>Event entries will appear as official schedules and results are confirmed.</p>}</div></section><Link className="back-link" href="/countries">← Back to country directory</Link>
    </div>
  </div>;
}

export function ArticleDetailPage() {
  const [, params] = useRoute("/news/:slug");
  const story = getStory(params?.slug ?? "");
  if (!story) return <NotFound />;
  return <div className="page-wrap"><div className="shell-width article-detail-wrap"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: story.category }]} /><div className="article-detail-grid"><article className="article-body"><div className="eyebrow"><span className="eyebrow-mark" />{story.category.toUpperCase()} {story.sample ? <Tag tone="amber">Sample editorial</Tag> : story.sourceUrl ? <Tag tone="dark">Source-verified summary</Tag> : null}</div><h1>{story.title}</h1><p className="article-deck">{story.excerpt}</p><div className="article-byline"><span className="article-author-avatar">ASH</span><span><b>{story.author}</b><small>{story.date}{story.sample ? " · Demonstration feature" : " · Historical event record"}</small></span></div><div className="article-detail-image"><Photo src={story.image} alt={story.imageAlt} loading="eager" /></div><div className="article-prose">{story.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>{story.sample ? <div className="sample-note"><span className="sample-dot" />This is sample editorial content, not live news reporting.</div> : story.sourceUrl ? <a className="source-link article-source-link" href={story.sourceUrl} target="_blank" rel="noreferrer">Official source: {story.sourceTitle} <ArrowUpRight size={13} /></a> : null}<Link className="text-link" href="/news">← Return to News</Link></article><aside className="article-sidebar"><div className="eyebrow"><span className="eyebrow-mark" />MORE IN THE NEWSROOM</div>{STORIES.filter((item) => item.id !== story.id).slice(0, 4).map((item) => <Link className="article-aside-link" href={`/news/${item.id}`} key={item.id}><Photo src={item.image} alt={item.imageAlt} /><span><small>{item.category}</small><b>{item.title}</b></span><ArrowUpRight size={14} /></Link>)}<Link className="button-dark" href="/arena">Take the conversation to The Arena <MessageCircle size={14} /></Link></aside></div></div></div>;
}

export function AboutPage() {
  return <div className="page-wrap"><section className="about-hero shell-width"><div className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />ABOUT AFRICAN SPORTS HUB</div><h1>A bigger conversation<br />about <em>sport in Africa.</em></h1><p>We are a destination to discover, celebrate and engage with the diversity of African sport — across disciplines, countries and communities.</p><Link className="button-primary" href="/sports">Explore the sports <ArrowRight size={15} /></Link><span className="about-hero-number">ASH — 01</span></section><div className="shell-width about-main"><section className="about-mission-grid"><div className="about-mission-card"><span className="eyebrow"><span className="eyebrow-mark" />OUR MISSION</span><h2>Recognition.<br />Visibility.<br /><em>Conversation.</em></h2><p>To promote and celebrate African sports by providing a platform that recognises sporting achievements, increases visibility for different disciplines and encourages conversations about the future of sports across the continent.</p></div><div className="about-vision-card"><span className="eyebrow eyebrow-gold"><span className="eyebrow-mark" />OUR VISION</span><blockquote>“To become a recognised digital destination for discovering, celebrating and engaging with African sports.”</blockquote><span className="vision-index">02 / 02</span></div></section><section className="about-values"><SectionHeading kicker="WHAT GUIDES US" title="A platform built around more than a score." description="African Sports Hub's editorial choices reflect the range and depth of sport across the continent." /><div className="values-grid"><article><span>01</span><h3>Many disciplines</h3><p>We make space for sports beyond the most familiar headlines, from netball and handball to hockey and boxing.</p></article><article><span>02</span><h3>Recognition with receipts</h3><p>Profile achievements connect to reliable federation, competition or organizer sources.</p></article><article><span>03</span><h3>Everyone in the frame</h3><p>Our sample profiles include athletes across regions, disciplines and genders.</p></article><article><span>04</span><h3>Open conversation</h3><p>Fans can browse community topics and polls, then sign in to share thoughts respectfully.</p></article></div></section><section className="about-values about-community"><div className="about-quote"><Sparkles size={19} /><p>African Sports Hub should not simply report what happens in African sports. It should create a space where people can discover, appreciate, discuss and celebrate the sporting achievements and diversity of an entire continent.</p><span>THE HUB'S PURPOSE</span></div><Link className="button-dark" href="/arena">Step into The Arena <ArrowRight size={15} /></Link></section></div></div>;
}

type HubUser = { id: number; name: string | null; email: string | null; role: "user" | "admin" };

function ProfileEditor({ user }: { user: HubUser }) {
  const profile = trpc.community.profile.get.useQuery();
  const save = trpc.community.profile.save.useMutation({ onSuccess: () => { profile.refetch(); toast.success("Your profile is saved."); }, onError: (error) => toast.error(error.message) });
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("");
  const [favoriteSport, setFavoriteSport] = useState("");
  const [initialized, setInitialized] = useState(false);
  useEffect(() => {
    if (profile.data && !initialized) {
      setBio(profile.data.bio ?? "");
      setCountry(profile.data.country ?? "");
      setFavoriteSport(profile.data.favoriteSport ?? "");
      setInitialized(true);
    }
  }, [profile.data, initialized]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.mutate({ bio, country: country || null, favoriteSport: favoriteSport || null });
  };
  return <section className="profile-editor"><div className="profile-owner"><span className="profile-avatar-large">{(user.name || user.email || "A").slice(0, 1).toUpperCase()}</span><div><span className="eyebrow"><span className="eyebrow-mark" />SIGNED-IN MEMBER</span><h2>{user.name || "African Sports Hub member"}</h2><p>{user.email}</p></div><ShieldCheck size={21} /></div>{profile.isLoading && <div className="loading-state">Loading saved profile…</div>}{profile.isError && <div className="load-error">Your profile could not be loaded. Refresh to try again.</div>}<form onSubmit={submit} className="member-profile-form"><label>Short bio <span>(up to 280 characters)</span><textarea value={bio} onChange={(event) => setBio(event.target.value)} maxLength={280} placeholder="Tell the community which sports you follow." /></label><div className="form-row"><label>Country <select value={country} onChange={(event) => setCountry(event.target.value)}><option value="">Choose a country</option>{COUNTRIES.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select></label><label>Favourite sport <select value={favoriteSport} onChange={(event) => setFavoriteSport(event.target.value)}><option value="">Choose a sport</option>{SPORTS.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select></label></div><div className="profile-save-row"><span>{bio.length}/280 characters · Profile settings are visible to you</span><button className="button-dark" type="submit" disabled={save.isPending || profile.isLoading}>{save.isPending ? "Saving…" : "Save profile"}<Check size={15} /></button></div></form></section>;
}

export function ProfilePage() {
  const auth = trpc.auth.me.useQuery(undefined, { retry: false });
  if (auth.isLoading) return <div className="page-wrap"><div className="shell-width loading-state">Loading your account…</div></div>;
  if (auth.error) return <div className="page-wrap"><div className="shell-width profile-login-prompt"><Users size={29} /><span className="eyebrow">ACCOUNT STATUS</span><h1>We could not check your <em>session just now.</em></h1><p>Retry the account check or use the sign-in action in the site header.</p><button className="button-primary" onClick={() => auth.refetch()}>Retry account check <ArrowRight size={15} /></button></div></div>;
  if (!auth.data) return <div className="page-wrap"><div className="shell-width profile-login-prompt"><Users size={29} /><span className="eyebrow">COMMUNITY PROFILE</span><h1>Your profile starts with <em>joining the conversation.</em></h1><p>Sign in with your Manus account to maintain your profile, create discussions and comment on sports topics.</p><button className="button-primary" onClick={() => { try { startLogin(); } catch (error) { toast.error(error instanceof Error ? error.message : "Sign-in is unavailable."); } }}>Sign in / Register <ArrowRight size={15} /></button></div></div>;
  return <div className="page-wrap"><div className="shell-width"><PageLead kicker="Community profile" title={<>Your seat in <em>The Arena.</em></>} summary="Update your sports identity and participate in community discussions. Profile access requires sign-in." /><ProfileEditor user={auth.data as HubUser} /></div></div>;
}
