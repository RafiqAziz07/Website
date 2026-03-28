import { Avatar, Button, Card, Chip } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";
import { articleHref, categoryHref, formatRelativeTime, initialsFromName } from "../utils/site.js";

export default function NewsCard({ article, layout = "vertical", highlight = false, showCategory = true }) {
  const isHorizontal = layout === "horizontal";

  return (
    <Card
      variant={highlight ? "tertiary" : "default"}
      className={`story-card overflow-hidden border border-white/10 bg-[var(--surface)]/88 backdrop-blur-xl ${isHorizontal ? "md:flex-row" : ""}`}
    >
      <div className={`relative overflow-hidden ${isHorizontal ? "md:min-w-[42%] md:flex-[0.42]" : ""}`}>
        <RouterLink to={articleHref(article.id)} className="block">
          <img
            src={article.image}
            alt={article.title}
            className={`story-image w-full object-cover ${isHorizontal ? "aspect-[4/3] h-full" : "aspect-[16/11]"}`}
          />
        </RouterLink>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <Card.Header className="flex-col items-start gap-3 p-0">
          <div className="flex flex-wrap gap-2">
            {showCategory ? (
              <RouterLink to={categoryHref(article.category)}>
                <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{article.category}</Chip>
              </RouterLink>
            ) : null}
            <Chip className="border border-white/8 bg-white/6 text-[var(--muted)]">
              {formatRelativeTime(article.date)}
            </Chip>
          </div>

          <div className="space-y-2">
            <RouterLink to={articleHref(article.id)} className="block">
              <Card.Title className="text-balance text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                {article.title}
              </Card.Title>
            </RouterLink>
            <Card.Description className="text-sm leading-7 text-[var(--muted)]">
              {article.description}
            </Card.Description>
          </div>
        </Card.Header>

        <Card.Footer className="mt-auto flex items-center justify-between gap-4 p-0">
          <div className="flex items-center gap-3">
            <Avatar
              name={initialsFromName(article.author)}
              className="h-10 w-10 bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]"
            />
            <div>
              <p className="text-sm font-semibold text-[var(--text)]">{article.author}</p>
              <p className="text-xs text-[var(--muted)]">{article.readTime} min read</p>
            </div>
          </div>

          <RouterLink to={articleHref(article.id)}>
            <Button className="rounded-full border border-white/10 bg-white/8 px-4 text-sm font-semibold text-[var(--text)] backdrop-blur">
              Read
            </Button>
          </RouterLink>
        </Card.Footer>
      </div>
    </Card>
  );
}
