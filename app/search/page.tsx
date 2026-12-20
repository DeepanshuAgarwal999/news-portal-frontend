"use client";

import Link from "next/link";
import { useState, useEffect, useSearchParams } from "react";
import { StoryCard } from "@/components/story-card";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

interface SearchResult {
  id: string;
  title: string;
  slug: string;
  source: string; // "article", "magazine", "blog"
  summary: string;
  publishedAt: string;
  featuredImageUrl: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [sources, setSources] = useState<Set<string>>(new Set(["all"]));
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);
  const [page, setPage] = useState(1);

  // Parse search params from URL
  const { params } = useSearchParams();
  const urlQuery = params.get("q") || "";
  const urlSources = params.get("source") || "all";
  const urlPage = params.get("page") || "1";

  // Initialize state from URL
  useEffect(() => {
    if (!urlQuery && urlSources) {
      setQuery("");
      setSources(new Set(urlSources.split(",")));
    } else if (urlQuery) {
      setQuery(urlQuery);
    }
    setPage(parseInt(urlPage, 10));
  }, [urlQuery, urlSources, urlPage]);

  // Debounced search
  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const sourceParam = sources.has("all")
        ? ""
        : sources.has("articles")
          ? "articles"
          : sources.has("magazines")
            ? "magazines"
            : sources.has("blogs")
              ? "blogs"
              : "";

      const response = await fetch(
        `/api/v1/search?query=${encodeURIComponent(searchQuery)}&source=${sourceParam}&searchType=fulltext&page=${page}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const result = await response.json();
      setResults(result);
    } catch (err) {
      console.error("Search error:", err);
      setError("Failed to perform search. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle input change with debouncing
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    // Clear previous timeout
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // Set new timeout for 300ms debounce
    const timer = setTimeout(() => {
      performSearch(value);
    }, 300);

    setDebounceTimer(timer);
  };

  // Update sources when checkboxes change
  const toggleSource = (source: string) => {
    setSources((prev) => {
      const next = new Set(prev);
      if (next.has(source)) {
        next.delete(source);
      } else {
        next.add(source);
      }
      // If removing all, default to "all"
      if (next.size === 0) {
        next.add("all");
      }
      return next;
    });
    // Reset query to trigger search with new sources
    if (query.trim()) {
      performSearch(query);
    }
  };

  // Compute pagination info
  const totalResults = results.length;
  const totalPages = Math.ceil(totalResults / PAGE_SIZE);
  const startIdx = (page - 1) * PAGE_SIZE;
  const endIdx = startIdx + PAGE_SIZE;
  const paginatedResults = results.slice(startIdx, endIdx);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-background/90 sticky top-0 z-50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={handleInputChange}
                placeholder="Search articles, magazines, and blogs..."
                aria-label="Search stories"
                className="h-10 w-full rounded-full border bg-secondary/40 pl-12 pr-4 text-sm outline-none focus:border-accent transition"
                disabled={loading}
              />
            </div>

            <div className="flex items-center gap-2">
              {["all", "articles", "magazines", "blogs"].map((source) => {
                const isSelected = sources.has(source);
                return (
                  <label key={source} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSource(source)}
                      className="h-4 w-4 rounded border-accent accent-accent"
                      disabled={loading}
                    />
                    {sourceLabels[source]}
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Search Results */}
          {loading && (
            <div className="animate-pulse rounded bg-secondary/20 p-6">
              <span className="sr-only">Loading search results...</span>
            </div>
          )}

          {error && (
            <div className="rounded bg-red-100 p-4 text-red-800">
              <p className="font-medium">{error}</p>
            </div>
          )}

          {totalResults === 0 && !loading && !error && query.trim() && (
            <EmptyState
              title="No results found"
              description="Try adjusting your search terms or filters"
              actionHref="/"
              actionLabel="Return to homepage"
            />
          )}

          {paginatedResults.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedResults.map((result) => (
                <article key={result.id} className="group">
                  <StoryCard
                    story={{
                      id: result.id,
                      title: result.title,
                      slug: result.slug,
                      summary: result.summary,
                      publishedAt: result.publishedAt,
                      featuredImageUrl: result.featuredImageUrl,
                    }}
                    href={`/${result.source}/${result.slug}`}
                    showSummary
                  />
                </article>
              ))}
            </div>
          )}

          {/* No results state */}
          {totalResults > 0 && paginatedResults.length === 0 && !loading && !error && query.trim() && (
            <EmptyState
              title="No more results"
              description="Try adjusting your search terms or filters"
              actionHref="/search"
              actionLabel="Modify search"
            />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-8 flex items-center justify-between border-t border-border pt-8">
              {page > 1 && (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}${sources.has("all") ? "" : `&source=${Array.from(sources).join(",")}`}&page=${page - 1}`}
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent"
                >
                  ← Older results
                </Link>
              )}

              <span className="text-xs font-medium text-muted-foreground">
                Page {page} of {totalPages}
              </span>

              {page < totalPages && (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}${sources.has("all") ? "" : `&source=${Array.from(sources).join(",")}`}&page=${page + 1}`}
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent"
                >
                  Newer results →
                </Link>
              )}
            </nav>
          )}

          {/* Search stats */}
          {totalResults > 0 && (
            <div className="mt-4 text-sm text-muted-foreground">
              {totalResults} {"result" + (totalResults > 1 ? "s" : "")} found for{" "}
              <span className="font-primary">{query}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// Helper type for source labels
const sourceLabels: Record<string, string> = {
  all: "All Sources",
  articles: "Articles",
  magazines: "Magazines",
  blogs: "Blogs",
};