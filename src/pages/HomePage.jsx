import { Button, Card, Chip } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";
import NewsCard from "../components/NewsCard.jsx";
import SidebarPanel from "../components/SidebarPanel.jsx";
import { LoadingCard, LoadingSidebar } from "../components/LoadingBlock.jsx";
import { categories, getArticlesByCategory, getFeaturedArticle, getLatestArticles, getTrendingArticles, popularTags } from "../data/news.js";
import { articleHref, categoryHref } from "../utils/site.js";
import { useDelayedReady } from "../utils/useDelayedReady.js";

function HomeLoadingState() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_360px]">
        <LoadingCard tall />
        <LoadingSidebar />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const isReady = useDelayedReady(420, []);

  if (!isReady) {
    return <HomeLoadingState />;
  }

  const featured = getFeaturedArticle();
  const latestArticles = getLatestArticles(5);
  const trendingArticles = getTrendingArticles(6);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_360px]">
        <Card className="overflow-hidden border border-white/10 bg-[var(--surface)]/88 backdrop-blur-2xl">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
            <div className="relative">
              <img src={featured.image} alt={featured.title} className="h-full min-h-[360px] w-full object-cover" />
            </div>

            <div className="flex flex-col gap-6 p-6">
              <div className="flex flex-wrap gap-2">
                <Chip className="bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]">Featured</Chip>
                <RouterLink to={categoryHref(featured.category)}>
                  <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{featured.category}</Chip>
                </RouterLink>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Breaking Signal</p>
                <h1 className="max-w-3xl text-balance font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.05em] text-[var(--text)] md:text-5xl">
                  {featured.title}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">{featured.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <RouterLink to={articleHref(featured.id)}>
                  <Button className="h-11 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--navy)]">
                    Read Story
                  </Button>
                </RouterLink>
                <RouterLink to={categoryHref(featured.category)}>
                  <Button className="h-11 rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-[var(--text)]">
                    Explore {featured.category}
                  </Button>
                </RouterLink>
              </div>
            </div>
          </div>
        </Card>

        <SidebarPanel latestArticles={latestArticles} tags={popularTags.slice(0, 8)} />
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Trending</p>
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] text-[var(--text)]">
              The stories shaping the global desk
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">
              A horizontally flowing feed built to feel editorial, fast, and ready for real analytics-driven ranking later.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <RouterLink key={category.slug} to={categoryHref(category.name)}>
                <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{category.name}</Chip>
              </RouterLink>
            ))}
          </div>
        </div>

        <div className="flex snap-x gap-5 overflow-x-auto pb-2">
          {trendingArticles.map((article) => (
            <div key={article.id} className="min-w-[320px] snap-start md:min-w-[360px] xl:min-w-[400px]">
              <NewsCard article={article} layout="horizontal" />
            </div>
          ))}
        </div>
      </section>

      {categories.map((category) => (
        <section key={category.slug} className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">{category.name}</p>
              <h3 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] text-[var(--text)]">
                {category.name} coverage
              </h3>
              <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">{category.description}</p>
            </div>
            <RouterLink to={categoryHref(category.name)}>
              <Button className="h-11 rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-[var(--text)]">
                View All
              </Button>
            </RouterLink>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {getArticlesByCategory(category.slug)
              .slice(0, 4)
              .map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
