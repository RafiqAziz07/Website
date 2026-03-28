import { Button, Card, Chip, Input } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";
import { articleHref, formatRelativeTime } from "../utils/site.js";

export default function SidebarPanel({ latestArticles, tags }) {
  return (
    <div className="space-y-5">
      <Card variant="secondary" className="border border-white/10 bg-[var(--surface)]/88 p-5 backdrop-blur-xl">
        <Card.Header className="flex-col items-start gap-2 p-0">
          <Card.Title className="text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
            Latest Headlines
          </Card.Title>
          <Card.Description className="text-sm leading-6 text-[var(--muted)]">
            A compact feed for the top stories landing across the desk right now.
          </Card.Description>
        </Card.Header>
        <Card.Content className="mt-5 space-y-4 p-0">
          {latestArticles.map((article) => (
            <RouterLink
              key={article.id}
              to={articleHref(article.id)}
              className="block rounded-[22px] border border-white/8 bg-white/4 p-4 transition duration-200 hover:border-white/16 hover:bg-white/7"
            >
              <p className="text-sm font-semibold leading-6 text-[var(--text)]">{article.title}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                {article.category} / {formatRelativeTime(article.date)}
              </p>
            </RouterLink>
          ))}
        </Card.Content>
      </Card>

      <Card variant="secondary" className="border border-white/10 bg-[var(--surface)]/88 p-5 backdrop-blur-xl">
        <Card.Header className="flex-col items-start gap-2 p-0">
          <Card.Title className="text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
            Popular Topics
          </Card.Title>
          <Card.Description className="text-sm leading-6 text-[var(--muted)]">
            Trending tags editors can spin into dedicated coverage later.
          </Card.Description>
        </Card.Header>
        <Card.Content className="mt-5 flex flex-wrap gap-3 p-0">
          {tags.map((tag) => (
            <Chip key={tag} className="border border-white/10 bg-white/8 px-1 text-[var(--text)]">
              {tag}
            </Chip>
          ))}
        </Card.Content>
      </Card>

      <Card variant="secondary" className="border border-white/10 bg-[var(--surface)]/88 p-5 backdrop-blur-xl">
        <Card.Header className="flex-col items-start gap-2 p-0">
          <Card.Title className="text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
            Morning Briefing
          </Card.Title>
          <Card.Description className="text-sm leading-6 text-[var(--muted)]">
            A HeroUI-ready newsletter block for the backend or email flow you add later.
          </Card.Description>
        </Card.Header>
        <Card.Content className="mt-5 space-y-3 p-0">
          <Input aria-label="Email address" placeholder="name@company.com" />
          <Button className="h-11 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--navy)]">
            Subscribe
          </Button>
        </Card.Content>
      </Card>
    </div>
  );
}
