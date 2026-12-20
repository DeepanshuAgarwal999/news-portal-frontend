import Link from "next/link";
import { publicApi } from "@/lib/public-api";
import type { ArticleResponse, PageInfo } from "@/types";
import { StoryCard } from "@/components/story-card";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/empty-state";

const PAGE_SIZE = 12;

// When category/search filters are active, fetch multiple backend pages
// to ensure enough articles remain after client-side filtering.
const FILTER_FETCH_PAGES = 5;

interface ArticlesPageProps {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: ArticlesPageProps) {
  const { category, q } = await searchParams;
  const title = category
    ? `${category} - Articles`
    : q
      ? `Search: ${q}`
      : "All Articles";
  return {
    title,
    description: category
      ? `Browse the latest articles in the ${category} category.`
      : q
        ? `Search results for "${q}" across our newsroom.`
        : "The latest news, analysis and features from our global contributors.",
  };
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const { category, q, page: pageParam } = await searchParams;
  const page = Math.max(0, parseInt(pageParam ?? "0", 10));
  const hasFilter = Boolean(category || q);

  // Fetch articles from the backend using server-side pagination (page + size params).
  // When filters are active, pull several backend pages to build a pool for client-side filtering.
  const fetchPageCount = hasFilter ? FILTER_FETCH_PAGES : 1;

  const pageResults = await Promise.allSettled(
    Array.from({ length: fetchPageCount }, (_, i) => publicApi.articles(i, PAGE_SIZE))
  );

  const allArticles: ArticleResponse[] = pageResults
    .filter(
      (r): r is PromiseFulfilledResult<{ items: ArticleResponse[]; page: PageInfo }> =>
        r.status === "fulfilled",
    )
    .flatMap((r) => r.value.items)
    .filter((a) => a.status?.toString() === "PUBLISHED");

  // Client-side filtering by category and search (backend does not support query params)
  let filtered = allArticles;
  if (category) {
    filtered = filtered.filter(
      (a) => a.category?.toLowerCase() === category.toLowerCase(),
    );
  }
  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter(
      (a) =>
        a.title?.toLowerCase().includes(query) ||
        a.summary?.toLowerCase().includes(query) ||
        a.category?.toLowerCase().includes(query),
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Distinct categories for filter pills (from fetched pool)
  const categories = Array.from(new Set(allArticles.map((a) => a.category).filter(Boolean))).sort();

  if (total === 0 && (category || q)) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Newsroom"
          title={category ? `Articles in ${category}` : `Search results for "${q}"`}
          description="No articles found matching your criteria."
          href="/articles"
          linkLabel="Back to all articles"
        />
        <EmptyState actionHref="/articles" actionLabel="Visit the newsroom" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-border pb-8">
        <SectionHeading
          eyebrow="Newsroom"
          title={category ? `${category} Articles` : "All Articles"}
          description={
            category
              ? `The latest stories and analysis from our ${category} desk.`
              : "Reporting, analysis and fresh perspectives from our global contributors."
          }
          href="/articles"
          linkLabel="All articles"
        />
      </header>

      {/* Filter controls */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/articles?q=${q ?? ""}`}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${!category ? "border-accent text-accent bg-accent/10" : "border-border/60 text-muted-foreground hover:border-accent hover:text-accent"}`}
          >
            All categories
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/articles?category=${encodeURIComponent(cat)}${q ? `&q=${q}` : ""}`}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${category === cat ? "border-accent text-accent bg-accent/10" : "border-border/60 text-muted-foreground hover:border-accent hover:text-accent"}`}
            >
              {cat}
            </Link>
          ))}
        </div>
        {q && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            Search results for <span className="font-semibold text-primary">"{q}"</span> ({total} found)
          </div>
        )}
      </div>

      {paginated.length > 0 ? (
        <>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((article) => (
              <article key={article.id}>
                <StoryCard
                  story={article}
                  href={`/articles/${article.slug}`}
                  showSummary
                />
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-12 flex items-center justify-between border-t border-border pt-8">
              {page > 0 && (
                <Link
                  href={`/articles?category=${encodeURIComponent(category ?? "")}${q ? `&q=${q}` : ""}&page=${page - 1}`}
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent"
                >
                  ← Newer articles
                </Link>
              )}
              <span className="text-xs font-medium text-muted-foreground">
                Page {page + 1} of {totalPages}
              </span>
              {page < totalPages - 1 && (
                <Link
                  href={`/articles?category=${encodeURIComponent(category ?? "")}${q ? `&q=${q}` : ""}&page=${page + 1}`}
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent"
                >
                  Older articles →
                </Link>
              )}
            </nav>
          )}
        </>
      ) : (
        <EmptyState actionHref="/articles" actionLabel="Visit the newsroom" />
      )}
    </div>
  );
}
