import type { Article } from "@/types";
import { SectionHeading } from "@/components/section-heading";
import { StoryCard } from "@/components/story-card";
import { EmptyState } from "@/components/empty-state";

interface NewsSectionProps {
  articles: Article[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export function NewsSection({
  articles,
  title = "Latest stories",
  subtitle,
  viewAllHref,
  viewAllLabel = "View all articles",
}: NewsSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="From the newsroom"
        title={title}
        description={subtitle}
        href={viewAllHref}
        linkLabel={viewAllLabel}
      />
      {articles.length ? (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((article) => (
            <StoryCard key={article.id} story={article} href={`/articles/${article.slug}`} />
          ))}
        </div>
      ) : (
        <EmptyState actionHref="/articles" actionLabel="Visit the newsroom" />
      )}
    </section>
  );
}
