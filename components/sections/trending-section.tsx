"use client";

import Link from "next/link";
import { ArrowRight, Flame, Clock3 } from "lucide-react";
import type { Article } from "@/types";
import { StoryCard } from "@/components/story-card";
import { SectionHeading } from "@/components/section-heading";
import { formatDate, readingTime } from "@/lib/utils";

interface TrendingSectionProps {
  articles: Article[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
}

export function TrendingSection({ articles, title = "Trending now", subtitle, viewAllHref }: TrendingSectionProps) {
  const trending = articles.slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 border-y border-border">
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Flame className="h-4 w-4 text-accent" />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Most read</p>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-sm leading-6 text-muted-foreground">{subtitle}</p>}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary hover:text-accent"
          >
            View all <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      <div className="grid gap-y-8 lg:grid-cols-2 lg:gap-x-8">
        {trending.map((article, index) => (
          <article key={article.id} className="group grid grid-cols-[3rem_1fr] gap-4 items-start border-b border-border/40 pb-8 last:border-0 last:pb-0">
            <span className="text-4xl font-display font-bold text-primary/10 leading-none">{index + 1}</span>
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-x-2">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-accent">
                  {article.category || "Insights"}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock3 className="h-3 w-3" /> {readingTime(article.content)} min read
                </span>
              </div>
              <h3 className="font-display font-semibold leading-[1.2] tracking-tight text-primary text-lg sm:text-xl">
                <Link href={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
                  {article.title}
                </Link>
              </h3>
              {article.summary && (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-foreground/65">{article.summary}</p>
              )}
              <div className="mt-4 flex items-center gap-3">
                <time dateTime={article.publishedAt ?? article.createdAt} className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {new Date(article.publishedAt ?? article.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
