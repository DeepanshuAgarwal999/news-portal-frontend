import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api } from "@/lib/axios";
import type { MagazineResponse } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

async function fetchMagazine(slug: string): Promise<MagazineResponse | null> {
  try {
    const { data } = await api.get<MagazineResponse>(`/magazines/${slug}`);
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = await fetchMagazine(slug);
  if (!m) return { title: "Magazine not found" };
  return {
    title: m.metaTitle ?? m.name,
    description: m.metaDescription ?? undefined,
  };
}

export default async function MagazinePage({ params }: Props) {
  const { slug } = await params;
  const m = await fetchMagazine(slug);
  if (!m) notFound();

  const date = m.publishedAt ? new Date(m.publishedAt) : null;

  return (
    <article className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        {m.category && <p className="mb-4 text-sm font-semibold text-accent">{m.category}</p>}
        <h1 className="font-display text-4xl font-semibold leading-[1.15] tracking-tight text-primary sm:text-5xl">
          {m.name}
        </h1>
        {date && (
          <time dateTime={m.publishedAt ?? ""} className="mt-6 block text-sm text-muted-foreground">
            {date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </time>
        )}
      </header>

      {m.featuredImageUrl && (
        <div className="relative mb-12 aspect-[3/4] max-w-lg mx-auto overflow-hidden rounded-sm bg-primary">
          <Image
            src={m.featuredImageUrl}
            alt={m.imageAlt ?? m.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-article">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
      </div>

      <footer className="mt-16 border-t border-border pt-8">
        <Link href="/magazines" className="text-sm font-semibold text-primary hover:text-accent">
          ← All magazines
        </Link>
      </footer>
    </article>
  );
}
