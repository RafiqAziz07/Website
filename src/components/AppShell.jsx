import { Button, Card, Chip, Input, Label, Switch } from "@heroui/react";
import { useEffect, useState } from "react";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { categories, getTrendingArticles, searchArticles } from "../data/news.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { articleHref, categoryHref, formatRelativeTime } from "../utils/site.js";

function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const results = query.trim() ? searchArticles(query, 6) : getTrendingArticles(6);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 px-4 py-6 backdrop-blur-md">
      <div className="mx-auto w-full max-w-4xl">
        <Card variant="tertiary" className="border border-white/10 bg-[var(--surface-strong)]/95 p-5 shadow-2xl">
          <Card.Header className="flex items-start justify-between gap-4 p-0">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Search the desk</p>
              <Card.Title className="text-3xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                Find stories, desks, and authors
              </Card.Title>
              <Card.Description className="text-sm leading-6 text-[var(--muted)]">
                HeroUI is driving the search input here, while the results stay connected to the same shared newsroom data.
              </Card.Description>
            </div>
            <Button className="rounded-full border border-white/10 bg-white/8 text-[var(--text)]" onPress={onClose}>
              Close
            </Button>
          </Card.Header>

          <Card.Content className="mt-6 space-y-5 p-0">
            <Input
              aria-label="Search stories"
              placeholder="Search GlobalPulse"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            <div className="grid gap-3">
              {results.map((article) => (
                <RouterLink
                  key={article.id}
                  to={articleHref(article.id)}
                  onClick={onClose}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-4 transition duration-200 hover:border-white/18 hover:bg-white/7"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{article.category}</Chip>
                    <Chip className="border border-white/8 bg-white/6 text-[var(--muted)]">
                      {formatRelativeTime(article.date)}
                    </Chip>
                  </div>
                  <p className="mt-3 text-lg font-semibold tracking-[-0.03em] text-[var(--text)]">{article.title}</p>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{article.description}</p>
                </RouterLink>
              ))}
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}

function navClassName(isActive) {
  return [
    "rounded-full px-4 py-2 text-sm font-semibold transition duration-200",
    isActive
      ? "bg-[var(--accent)] text-[var(--navy)]"
      : "border border-white/10 bg-white/6 text-[var(--muted)] hover:border-white/20 hover:text-[var(--text)]",
  ].join(" ");
}

export default function AppShell({ children }) {
  const { isDark, setThemeMode, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsSearchOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute right-[-6%] top-20 h-96 w-96 rounded-full bg-blue-500/12 blur-3xl" />
        <div className="absolute bottom-[-8%] left-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-[min(1320px,calc(100%-1.25rem))] flex-col pb-12 md:w-[min(1320px,calc(100%-2rem))]">
        <header className="sticky top-3 z-40 py-3">
          <Card className="border border-white/10 bg-[var(--surface)]/78 px-4 py-3 backdrop-blur-2xl">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <RouterLink to="/" className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-[18px] bg-[linear-gradient(135deg,var(--navy),var(--accent))] text-sm font-bold tracking-[0.2em] text-white">
                    GP
                  </div>
                  <div>
                    <p className="font-['Space_Grotesk'] text-xl font-bold tracking-[-0.04em] text-[var(--text)]">
                      GlobalPulse
                    </p>
                    <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">HeroUI v3 newsroom</p>
                  </div>
                </RouterLink>

                <div className="hidden items-center gap-3 lg:flex">
                  <Button
                    className="rounded-full border border-white/10 bg-white/8 px-4 text-sm font-semibold text-[var(--text)]"
                    onPress={() => setIsSearchOpen(true)}
                  >
                    Search
                  </Button>
                  <Switch isSelected={isDark} onSelectedChange={(isSelected) => setThemeMode(isSelected ? "dark" : "light")}>
                    {({ isSelected }) => (
                      <>
                        <Switch.Control
                          className={`h-8 w-14 rounded-full border border-white/12 px-1 transition ${
                            isSelected ? "bg-[var(--accent)]" : "bg-white/10"
                          }`}
                        >
                          <Switch.Thumb
                            className={`h-6 w-6 rounded-full bg-white shadow-sm transition ${isSelected ? "translate-x-6" : ""}`}
                          />
                        </Switch.Control>
                        <Label className="text-sm font-semibold text-[var(--text)]">
                          {isSelected ? "Dark" : "Light"}
                        </Label>
                      </>
                    )}
                  </Switch>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <NavLink to="/" end className={({ isActive }) => navClassName(isActive)}>
                  Home
                </NavLink>
                {categories.map((category) => (
                  <NavLink
                    key={category.slug}
                    to={categoryHref(category.name)}
                    className={({ isActive }) => navClassName(isActive)}
                  >
                    {category.name}
                  </NavLink>
                ))}
                <div className="flex items-center gap-2 lg:hidden">
                  <Button
                    className="rounded-full border border-white/10 bg-white/8 px-4 text-sm font-semibold text-[var(--text)]"
                    onPress={() => setIsSearchOpen(true)}
                  >
                    Search
                  </Button>
                  <Button
                    className="rounded-full border border-white/10 bg-white/8 px-4 text-sm font-semibold text-[var(--text)]"
                    onPress={toggleTheme}
                  >
                    {isDark ? "Light" : "Dark"}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </header>

        <main className="flex-1 pt-4">{children}</main>

        <footer className="mt-12">
          <Card className="border border-white/10 bg-[var(--surface)]/82 p-6 backdrop-blur-2xl">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr_1fr]">
              <div className="space-y-3">
                <p className="font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.04em] text-[var(--text)]">
                  GlobalPulse
                </p>
                <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
                  A React 19 and HeroUI v3 rewrite of the newsroom, designed to stay elegant now and easy to connect to live APIs later.
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Explore</p>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 4).map((category) => (
                    <RouterLink key={category.slug} to={categoryHref(category.name)} className={navClassName(false)}>
                      {category.name}
                    </RouterLink>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Contact</p>
                <div className="space-y-2 text-sm text-[var(--muted)]">
                  <p>hello@globalpulse.news</p>
                  <p>Editorial / Partnerships / Product</p>
                  <p>Static frontend, ready for live services later</p>
                </div>
              </div>
            </div>
          </Card>
        </footer>
      </div>
    </div>
  );
}
