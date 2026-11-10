import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router as WouterRouter, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SiteShell from "./components/SiteShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ArenaPage from "./pages/Arena";
import { AboutPage, ArticleDetailPage, AthleteDetailPage, CountryDetailPage, SportDetailPage } from "./pages/Profiles";
import { AthletesPage, CountriesPage, EventsPage, NewsPage, SearchPage, SportsPage } from "./pages/Directories";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": { title: "African Sports Hub | One Continent. Countless Sports.", description: "Discover African sports across disciplines, countries and communities." },
  "/news": { title: "African Sports News | African Sports Hub", description: "Explore African sports features, perspectives and competition updates." },
  "/sports": { title: "Explore African Sports | African Sports Hub", description: "Explore 13 sporting disciplines and African athletes." },
  "/athletes": { title: "Recognised African Athletes | African Sports Hub", description: "Read verified profiles of established athletes from across Africa." },
  "/countries": { title: "African Countries & Sport | African Sports Hub", description: "Explore countries and their sporting identities across Africa." },
  "/events": { title: "African Sports Events & Competitions | African Sports Hub", description: "Upcoming dates and verified completed event results." },
  "/arena": { title: "The Arena | Polls & Topics | African Sports Hub", description: "Browse local poll questions and editorial discussion prompts; this static site has no shared votes or posts." },
  "/about": { title: "About African Sports Hub", description: "Our mission and vision for celebrating African sport." },
  "/search": { title: "Search | African Sports Hub", description: "Search sports, countries, profiles, stories and events." },
};

function PageMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const path = location.split("?")[0] || "/";
    const meta = PAGE_META[path] ?? { title: "African Sports Hub", description: "One Continent. Countless Sports. One Community." };
    document.title = meta.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = meta.description;
  }, [location]);
  return null;
}

function Wrapped({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}

function SiteRouter() {
  const base = import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <WouterRouter base={base}>
      <>
        <PageMetadata />
        <Switch>
          <Route path="/" component={() => <Wrapped><Home /></Wrapped>} />
          <Route path="/news" component={() => <Wrapped><NewsPage /></Wrapped>} />
          <Route path="/news/:slug" component={() => <Wrapped><ArticleDetailPage /></Wrapped>} />
          <Route path="/sports" component={() => <Wrapped><SportsPage /></Wrapped>} />
          <Route path="/sports/:slug" component={() => <Wrapped><SportDetailPage /></Wrapped>} />
          <Route path="/athletes" component={() => <Wrapped><AthletesPage /></Wrapped>} />
          <Route path="/athletes/:slug" component={() => <Wrapped><AthleteDetailPage /></Wrapped>} />
          <Route path="/countries" component={() => <Wrapped><CountriesPage /></Wrapped>} />
          <Route path="/countries/:slug" component={() => <Wrapped><CountryDetailPage /></Wrapped>} />
          <Route path="/events" component={() => <Wrapped><EventsPage /></Wrapped>} />
          <Route path="/arena" component={() => <Wrapped><ArenaPage /></Wrapped>} />
          <Route path="/about" component={() => <Wrapped><AboutPage /></Wrapped>} />
          <Route path="/search" component={() => <Wrapped><SearchPage /></Wrapped>} />
          <Route path="/404" component={() => <Wrapped><NotFound /></Wrapped>} />
          <Route component={() => <Wrapped><NotFound /></Wrapped>} />
        </Switch>
      </>
    </WouterRouter>
  );
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><SiteRouter /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
