"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import type { Magazine } from "@/types";
import { SectionHeading } from "@/components/section-heading";
import { formatDate } from "@/lib/utils";

interface MagazineCarouselProps {
  magazines: Magazine[];
  title?: string;
  subtitle?: string;
}

export function MagazineCarousel({ magazines, title = "The magazine", subtitle }: MagazineCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  if (!magazines.length) return null;

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-[#111b2e] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end gap-6">
          <div className="min-w-0 flex-1">
            <SectionHeading eyebrow="In print & digital" title={title} description={subtitle} href="/magazines" linkLabel="All editions" inverse />
          </div>
          <div className="mb-10 hidden shrink-0 gap-2 sm:flex">
            <button type="button" onClick={() => scrollBy(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-accent hover:text-accent" aria-label="Previous magazines"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => scrollBy(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-accent hover:text-accent" aria-label="Next magazines"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
        <ul ref={trackRef} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {magazines.map((magazine) => (
            <li key={magazine.id} className="w-[76%] shrink-0 snap-start sm:w-[42%] lg:w-[calc((100%-4.5rem)/4)]">
              <Link href={`/magazines/${magazine.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-white/5 shadow-2xl">
                  {magazine.featuredImageUrl ? (
                    <Image src={magazine.featuredImageUrl} alt={magazine.imageAlt ?? magazine.name} fill sizes="(max-width: 640px) 76vw, (max-width: 1024px) 42vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center"><BookOpen className="h-8 w-8 text-accent" /><span className="font-display text-2xl">{magazine.name}</span></div>
                  )}
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold leading-snug transition group-hover:text-accent">{magazine.name}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-white/45">{formatDate(magazine.publishedAt ?? magazine.createdAt, true) ?? "Latest edition"}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
