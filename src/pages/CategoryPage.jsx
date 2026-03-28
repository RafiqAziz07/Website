import { Button, Card, Chip, Pagination } from "@heroui/react";
import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { LoadingCard } from "../components/LoadingBlock.jsx";
import NewsCard from "../components/NewsCard.jsx";
import { getArticlesByCategory, getCategoryMeta, popularTags } from "../data/news.js";
import { articleHref, categoryHref } from "../utils/site.js";
import { useDelayedReady } from "../utils/useDelayedReady.js";

const STORIES_PER_PAGE = 4;

function CategoryLoadingState() {
  return (
    <div className="space-y-6">
      <LoadingCard tall />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    </div>
  );
}

export default function CategoryPage() {
  const { categorySlug = "world" } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const category = getCategoryMeta(categorySlug);
  const stories = getArticlesByCategory(category.slug);
  const totalPages = Math.max(1, Math.ceil(stories.length / STORIES_PER_PAGE));
  const visibleStories = stories.slice((currentPage - 1) * STORIES_PER_PAGE, currentPage * STORIES_PER_PAGE);
  const featuredStory = stories[0];
  const isReady = useDelayedReady(320, [category.slug]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category.slug]);

  if (!isReady) {
    return <CategoryLoadingState />;
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border border-white/10 bg-[var(--surface)]/88 backdrop-blur-2xl">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.8fr)]">
          <div className="p-6">
            <div className="flex flex-wrap gap-2">
              <Chip className="bg-[var(--accent)] text-sm font-semibold text-[var(--navy)]">Category</Chip>
              <Chip className="border border-white/10 bg-white/8 text-[var(--text)]">{category.name}</Chip>
            </div>
            <div className="mt-5 space-y-4">
              <h1 className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.05em] text-[var(--text)] md:text-5xl">
                {category.name}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-[var(--muted)]">{category.description}</p>
              <div className="flex flex-wrap gap-3">
                {popularTags.slice(0, 6).map((tag) => (
                  <Chip key={tag} className="border border-white/10 bg-white/8 text-[var(--text)]">
                    {tag}
                  </Chip>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 border-l border-white/8 p-6 lg:grid-cols-1">
            <div className="rounded-[28px] border border-white/8 bg-white/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">Stories</p>
              <p className="mt-3 text-4xl font-bold tracking-[-0.05em] text-[var(--text)]">{stories.length}</p>
            </div>
            <div className="rounded-[28px] border border-white/8 bg-white/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">Lead Story</p>
              <RouterLink to={articleHref(featuredStory.id)} className="mt-3 block text-lg font-semibold leading-7 text-[var(--text)]">
                {featuredStory.title}
              </RouterLink>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {visibleStories.map((article) => (
          <NewsCard key={article.id} article={article} showCategory={false} />
        ))}
      </div>

      <Card className="border border-white/10 bg-[var(--surface)]/88 p-5 backdrop-blur-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm leading-7 text-[var(--muted)]">
            Showing {Math.min((currentPage - 1) * STORIES_PER_PAGE + 1, stories.length)}-
            {Math.min(currentPage * STORIES_PER_PAGE, stories.length)} of {stories.length} stories.
          </p>

          <Pagination className="gap-2">
            <Pagination.Content className="gap-2">
              <Pagination.Item>
                <Pagination.Previous
                  isDisabled={currentPage === 1}
                  onPress={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-[var(--text)]"
                >
                  Prev
                </Pagination.Previous>
              </Pagination.Item>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <Pagination.Item key={pageNumber}>
                  <Pagination.Link
                    isActive={pageNumber === currentPage}
                    onPress={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      pageNumber === currentPage
                        ? "bg-[var(--accent)] text-[var(--navy)]"
                        : "border border-white/10 bg-white/8 text-[var(--text)]"
                    }`}
                  >
                    {pageNumber}
                  </Pagination.Link>
                </Pagination.Item>
              ))}

              <Pagination.Item>
                <Pagination.Next
                  isDisabled={currentPage === totalPages}
                  onPress={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                  className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-[var(--text)]"
                >
                  Next
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          </Pagination>
        </div>
      </Card>

      <div className="flex justify-center">
        <RouterLink to={categoryHref("World")}>
          <Button className="h-11 rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-[var(--text)]">
            Jump to World
          </Button>
        </RouterLink>
      </div>
    </div>
  );
}
