"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { Article } from "@/types";
import { formatDate, readingTime } from "@/lib/utils";

export function HeroSection({ articles }: { articles: Article[] }) {
  const slides = articles.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const next = useCallback(() => {
    setIndex((current) => (total ? (current + 1) % total : 0));
  }, [total]);

  useEffect(() => {
    if (total <= 1 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(next, 7000);
    return () => window.clearInterval(timer);
  }, [next, paused, total]);

  if (!total) {
    return (
      <section className="border-b border-border bg-secondary/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-accent">Independent business journalism</p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-tight text-primary sm:text-7xl">
            Ideas and leaders shaping what comes next.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-foreground/65">
            Global reporting on business, technology and leadership—with the context to see beyond the headline.
          </p>
          <Link href="/articles" className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-accent">
            Explore the newsroom <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const article = slides[index];
  const secondary = slides.filter((_, itemIndex) => itemIndex !== index).slice(0, 3);
  const date = formatDate(article.publishedAt ?? article.createdAt);

  return (
    <section aria-label="Featured stories" className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between border-t-2 border-primary pt-4">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">The lead story</p>
        <p className="hidden text-xs text-muted-foreground sm:block">Perspectives worth your time</p>
      </div>
      <div className="grid overflow-hidden rounded-xl bg-primary shadow-[0_24px_70px_-35px_rgba(15,23,42,0.55)] lg:grid-cols-[minmax(0,1.75fr)_minmax(300px,0.85fr)]">
        <div className="relative min-h-[540px] overflow-hidden sm:min-h-[580px]">
          {article.featuredImageUrl ? (
            <Image
              key={article.id}
              src={article.featuredImageUrl}
              alt={article.imageAlt ?? article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#334155_0%,#111827_65%)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/5" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white/75">
              <span className="rounded-full bg-accent px-3 py-1.5 text-white">{article.category || "Featured"}</span>
              <span>{readingTime(article.content)} min read</span>
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              <Link href={`/articles/${article.slug}`} className="transition hover:text-white/85">
                {article.title}
              </Link>
            </h1>
            {article.summary && <p className="mt-5 line-clamp-2 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">{article.summary}</p>}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href={`/articles/${article.slug}`} className="group inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                Read full story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              {date && <time dateTime={article.publishedAt ?? article.createdAt} className="text-xs text-white/55">{date}</time>}
            </div>
          </div>
        </div>

        <div className="flex flex-col bg-[#111b2e] p-6 text-white sm:p-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/55">More top stories</h2>
            {total > 1 && (
              <button type="button" onClick={() => setPaused((value) => !value)} className="rounded-full p-1.5 text-white/55 hover:bg-white/10 hover:text-white" aria-label={paused ? "Play featured stories" : "Pause featured stories"}>
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
          <div className="divide-y divide-white/10">
            {secondary.map((story) => (
              <article key={story.id} className="group py-6 first:pt-4">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-accent">{story.category}</p>
                <h3 className="font-display text-xl font-medium leading-snug">
                  <Link href={`/articles/${story.slug}`} className="transition group-hover:text-white/75">{story.title}</Link>
                </h3>
                <p className="mt-3 text-[11px] text-white/40">{formatDate(story.publishedAt ?? story.createdAt, true)}</p>
              </article>
            ))}
          </div>
          {total > 1 && (
            <div className="mt-auto flex items-center gap-2 pt-6" role="group" aria-label="Choose featured story">
              {slides.map((story, itemIndex) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-label={`Show featured story ${itemIndex + 1}`}
                  aria-current={itemIndex === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${itemIndex === index ? "w-9 bg-accent" : "w-4 bg-white/20 hover:bg-white/50"}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
