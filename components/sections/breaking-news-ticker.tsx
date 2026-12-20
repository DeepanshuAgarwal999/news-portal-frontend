"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import type { Article } from "@/types";
import { publicApi } from "@/lib/public-api";

interface BreakingNewsTickerProps {
  articles?: Article[];
}

export function BreakingNewsTicker({ articles: passedArticles }: BreakingNewsTickerProps) {
  const [items, setItems] = useState<Article[]>([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (passedArticles && passedArticles.length > 0) {
        if (mounted) setItems(passedArticles.slice(0, 10));
        return;
      }
      try {
        const { items: fetched } = await publicApi.articles(0, 12);
        if (mounted) setItems(fetched);
      } catch {
        // Silently fail - ticker is optional
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [passedArticles]);

  if (items.length === 0) return null;

  return (
    <section className="border-b border-border bg-primary">
      <div className="relative overflow-hidden h-11">
        <div className="absolute left-0 top-0 bottom-0 flex items-center gap-2.5 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground bg-primary z-10">
          <AlertTriangle className="h-3.5 w-3.5 animate-pulse text-accent" />
          Breaking News
        </div>
        <div className="absolute left-20 top-0 bottom-0 right-0 flex items-center px-4">
          <div className="flex gap-12 animate-marquee" style={{ animationDelay: "0s" }}>
            {items.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="whitespace-nowrap text-xs text-gray-300 hover:text-accent transition-colors"
              >
                {article.category} &bull; {article.title}
              </Link>
            ))}
            {items.map((article) => (
              <Link
                key={`dup-${article.id}`}
                href={`/articles/${article.slug}`}
                className="whitespace-nowrap text-xs text-foreground/60 hover:text-accent transition-colors"
              >
                {article.category} &bull; {article.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
