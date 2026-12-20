import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/types";
import type { Category } from "@/types";
import { StoryCard } from "@/components/story-card";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

interface CategoryNewsSectionProps {
  category: Category;
  articles: Article[];
  viewAllHref?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Business: "bg-blue-600 text-white",
  Technology: "bg-purple-600 text-white",
  Leadership: "bg-emerald-600 text-white",
  Innovation: "bg-orange-500 text-white",
  Finance: "bg-indigo-600 text-white",
  Markets: "bg-rose-500 text-white",
  Strategy: "bg-violet-600 text-white",
  Startups: "bg-amber-500 text-white",
  "World News": "bg-red-500 text-white",
  Opinion: "bg-slate-600 text-white",
};

export function CategoryNewsSection({ category, articles, viewAllHref }: CategoryNewsSectionProps) {
  const featured = articles[0];
  const rest = articles.slice(1, 4);
  const colorClass = CATEGORY_COLORS[category.name] || "bg-primary text-primary-foreground";
  const hasArticles = articles.length > 0;

  if (!hasArticles) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span
            className={cn(
              "inline-block mb-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em]",
              colorClass,
            )}
          >
            {category.name}
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {category.name} Insights
          </h2>
          {category.subCategories?.length && (
            <p className="mt-2 text-xs text-muted-foreground">
              {category.subCategories.map((sc) => sc.name).join(" &bull; ")}
            </p>
          )}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary hover:text-accent"
          >
            View all {category.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-12">
        {/* Featured large article */}
        {featured && (
          <article className="lg:col-span-7">
            <StoryCard story={featured} href={`/articles/${featured.slug}`} priority showSummary />
          </article>
        )}
        {/* Smaller articles grid */}
        <div className="lg:col-span-5 grid gap-6">
          {rest.map((article) => (
            <StoryCard key={article.id} story={article} href={`/articles/${article.slug}`} variant="horizontal" />
          ))}
        </div>
      </div>
    </section>
  );
}
