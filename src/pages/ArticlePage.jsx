import { Avatar, Button, Card, Chip } from "@heroui/react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { LoadingCard } from "../components/LoadingBlock.jsx";
import NewsCard from "../components/NewsCard.jsx";
import { getArticleById, getFeaturedArticle, getRelatedArticles } from "../data/news.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { categoryHref, formatDate, initialsFromName } from "../utils/site.js";
import { useDelayedReady } from "../utils/useDelayedReady.js";

function ArticleLoadingState() {
  return (
    <div className="space-y-6">
      <LoadingCard tall />
      <LoadingCard tall />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    </div>
  );
}

export default function ArticlePage() {
  const { articleId } = useParams();
  const { isDark } = useTheme();
  const article = getArticleById(articleId) ?? getFeaturedArticle();
  const relatedArticles = getRelatedArticles(article, 3);
  const isReady = useDelayedReady(360, [article.id]);

  if (!isReady) {
    return <ArticleLoadingState />;
  }

  const shareOnX = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`,
      "_blank",
      "noopener,noreferrer,width=640,height=520",
    );
  };

  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
      "_blank",
      "noopener,noreferrer,width=640,height=520",
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      window.prompt("Copy this link", window.location.href);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border border-white/10 bg-[var(--surface)]/88 backdrop-blur-2xl">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(380px,0.95fr)]">
          <div className="flex flex-col gap-5 p-6">
            <div className="flex flex-wrap gap-2">
              <Chip className="bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]">{article.tag}</Chip>
              <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{article.category}</Chip>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-4xl text-balance font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.05em] text-[var(--text)] md:text-5xl">
                {article.title}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-[var(--muted)]">{article.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 rounded-[28px] border border-white/8 bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <Avatar
                  name={initialsFromName(article.author)}
                  className="h-11 w-11 bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]"
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">{article.author}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{formatDate(article.date)}</p>
                </div>
              </div>
              <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{article.readTime} min read</Chip>
            </div>
          </div>

          <div className="relative">
            <img src={article.image} alt={article.title} className="h-full min-h-[360px] w-full object-cover" />
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)]">
        <Card className="h-fit border border-white/10 bg-[var(--surface)]/88 p-5 backdrop-blur-xl lg:sticky lg:top-32">
          <Card.Header className="flex-col items-start gap-2 p-0">
            <Card.Title className="text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
              Share
            </Card.Title>
            <Card.Description className="text-sm leading-6 text-[var(--muted)]">
              Static share actions you can later connect to real URLs.
            </Card.Description>
          </Card.Header>
          <Card.Content className="mt-4 flex flex-col gap-3 p-0">
            <Button className="h-11 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--navy)]" onPress={shareOnX}>
              Share on X
            </Button>
            <Button
              className={`h-11 rounded-full px-5 text-sm font-semibold ${
                isDark
                  ? "border border-white/10 bg-white/8 text-[var(--text)]"
                  : "border border-slate-900/10 bg-slate-900/5 text-[var(--text)]"
              }`}
              onPress={shareOnFacebook}
            >
              Share on Facebook
            </Button>
            <Button
              className="h-11 rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-[var(--text)]"
              onPress={copyLink}
            >
              Copy Link
            </Button>
          </Card.Content>
        </Card>

        <Card className="border border-white/10 bg-[var(--surface)]/88 p-6 backdrop-blur-2xl">
          <Card.Content className="space-y-6 p-0">
            {article.content.map((block) =>
              block.type === "heading" ? (
                <h2
                  key={block.text}
                  className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] text-[var(--text)]"
                >
                  {block.text}
                </h2>
              ) : (
                <p key={block.text} className="max-w-4xl text-base leading-9 text-[var(--muted)]">
                  {block.text}
                </p>
              ),
            )}

            <div className="flex flex-wrap gap-3 border-t border-white/8 pt-5">
              <Chip className="bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]">{article.category}</Chip>
              <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{article.tag}</Chip>
              <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">Global reporting</Chip>
            </div>
          </Card.Content>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Related Articles</p>
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.04em] text-[var(--text)]">
              More from the {article.category} desk
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">
              These cards reuse the same HeroUI component system, so recommendation logic can be swapped in later without reworking the page.
            </p>
          </div>
          <RouterLink to={categoryHref(article.category)}>
            <Button className="h-11 rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-[var(--text)]">
              Browse {article.category}
            </Button>
          </RouterLink>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {relatedArticles.map((relatedArticle) => (
            <NewsCard key={relatedArticle.id} article={relatedArticle} />
          ))}
        </div>
      </section>
    </div>
  );
}
