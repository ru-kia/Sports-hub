import { useState, type ReactNode } from "react";
import { ArrowRight, LogIn, Menu, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";

const navItems = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Sports", href: "/sports" },
  { label: "Athletes", href: "/athletes" },
  { label: "Countries", href: "/countries" },
  { label: "Events", href: "/events" },
  { label: "The Arena", href: "/arena" },
  { label: "About Us", href: "/about" },
];

function Brand() {
  return <Link href="/" className="brand" aria-label="African Sports Hub home"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span className="brand-name">AFRICAN <b>SPORTS</b><br /><i>HUB</i></span></Link>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const auth = trpc.auth.me.useQuery(undefined, { retry: false, staleTime: 30_000 });
  const logout = trpc.auth.logout.useMutation({ onSuccess: () => { auth.refetch(); toast.success("You are signed out."); } });
  const user = auth.data;

  const goLogin = () => {
    try { startLogin(); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Sign-in is not available right now."); }
  };
  const runSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (term) setLocation(`/search?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };
  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="site-frame">
      <div className="topline"><span className="topline-label">THE CONTINENT'S SPORTING STORY</span><span className="topline-tagline">One Continent. Countless Sports. One Community.</span><span className="topline-live"><i /> A wider view of the game</span></div>
      <header className="site-header">
        <div className="header-main shell-width">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => <Link key={item.href} href={item.href} className={`nav-link ${location === item.href || (item.href !== "/" && location.startsWith(item.href)) ? "active" : ""}`}>{item.label}</Link>)}
          </nav>
          <div className="header-actions">
            <button className="icon-button search-toggle" type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
            {user ? <div className="account-menu"><Link href="/profile" className="account-chip"><span className="account-avatar">{(user.name || user.email || "A").slice(0, 1).toUpperCase()}</span><span className="account-name">{user.name || "My profile"}</span></Link><button className="quiet-button logout-button" onClick={() => logout.mutate()} disabled={logout.isPending}>Sign out</button></div> : <button className="header-signin" onClick={goLogin}><LogIn size={15} /> Sign in <span className="register-divider">/</span> Join</button>}
            <button className="icon-button mobile-menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
        <div className={`search-panel ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen}><form className="shell-width search-form" onSubmit={runSearch}><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a sport, country, athlete or story" aria-label="Search African Sports Hub" disabled={!searchOpen} /><button type="submit" disabled={!searchOpen}>Search <ArrowRight size={15} /></button></form></div>
        <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`} aria-label="Mobile navigation">{navItems.map((item) => <Link key={item.href} href={item.href} className="mobile-nav-link" onClick={closeMenu}>{item.label}<ArrowRight size={15} /></Link>)}<button className="mobile-login" onClick={() => { closeMenu(); user ? logout.mutate() : goLogin(); }}>{user ? "Sign out" : "Sign in / Register"}</button></nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-main shell-width"><div className="footer-brand"><Brand /><p>One continent. Countless sports. One community.</p><p className="footer-copy">African Sports Hub makes room for the athletes, disciplines and conversations that shape African sport.</p></div><div className="footer-links"><div><span className="footer-label">DISCOVER</span><Link href="/news">Latest stories</Link><Link href="/sports">Sports directory</Link><Link href="/athletes">Athlete profiles</Link><Link href="/countries">Country spotlight</Link></div><div><span className="footer-label">TAKE PART</span><Link href="/events">Events calendar</Link><Link href="/arena">The Arena</Link><Link href="/about">Our mission</Link></div></div></div>
        <div className="footer-bottom shell-width"><span>© {new Date().getFullYear()} African Sports Hub</span><span>Coverage that looks beyond the usual headline.</span><span className="footer-colors"><i /><i /><i /></span></div>
      </footer>
    </div>
  );
}
