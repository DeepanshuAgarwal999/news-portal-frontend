import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, ImageIcon } from "lucide-react";
import type { Article, Blog } from "@/types";
import { cn, formatDate, readingTime } from "@/lib/utils";

interface StoryCardProps {
  story: Article | Blog;
  href: string;
  variant?: "default" | "horizontal" | "compact";
  priority?: boolean;
  showSummary?: boolean;
}

export function StoryCard({
  story,
  href,
  variant = "default",
  priority = false,
  showSummary = true,
}: StoryCardProps) {
  const horizontal = variant === "horizontal";
  const compact = variant === "compact";
  const date = formatDate(story.publishedAt ?? story.createdAt, true);

  return (
    <article className={cn("group", horizontal && "grid grid-cols-[7.5rem_1fr] gap-5 sm:grid-cols-[11rem_1fr]")}>
      <Link
        href={href}
        className={cn(
          "relative block overflow-hidden rounded-md bg-secondary",
          horizontal ? "aspect-[4/3]" : compact ? "mb-4 aspect-[16/9]" : "mb-5 aspect-[16/10]",
        )}
        aria-label={`Read ${story.title}`}
      >
        {story.featuredImageUrl ? (
          <Image
            src={story.featuredImageUrl}
            alt={story.imageAlt ?? story.title}
            fill
            priority={priority}
            sizes={horizontal ? "180px" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-primary/25">
            <ImageIcon className="h-8 w-8" />
          </span>
        )}
      </Link>

      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-accent">
            {story.category || "Insights"}
          </span>
          {!compact && (
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Clock3 className="h-3 w-3" /> {readingTime(story.content)} min read
            </span>
          )}
        </div>
        <h3 className={cn(
          "font-display font-semibold leading-[1.2] tracking-tight text-primary",
          compact ? "text-lg" : horizontal ? "text-xl sm:text-2xl" : "text-2xl",
        )}>
          <Link href={href} className="transition-colors group-hover:text-accent">
            {story.title}
            {!horizontal && <ArrowUpRight className="ml-1 inline h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />}
          </Link>
        </h3>
        {showSummary && story.summary && !compact && (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-foreground/65">
            {story.summary}
          </p>
        )}
        {date && (
          <time dateTime={story.publishedAt ?? story.createdAt} className="mt-3 block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            {date}
          </time>
        )}
      </div>
    </article>
  );
}
