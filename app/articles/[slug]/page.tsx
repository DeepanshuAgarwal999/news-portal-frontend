import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { api } from "@/lib/axios";
import type { ArticleResponse } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

async function fetchArticle(slug: string): Promise<ArticleResponse | null> {
  try {
    const { data } = await api.get(`/articles/${slug}`);
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await fetchArticle(slug);
  if (!a) return { title: "Article not found" };
  const description = a.metaDescription ?? a.summary ?? undefined;
  return {
    title: a.metaTitle ?? a.title,
    description,
    openGraph: {
      title: a.metaTitle ?? a.title,
      description,
      type: "article",
      publishedTime: a.publishedAt ?? undefined,
      images: a.featuredImageUrl ? [{ url: a.featuredImageUrl }] : [],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = await fetchArticle(slug);
  if (!a) notFound();

  const date = a.publishedAt ? new Date(a.publishedAt) : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        {a.category && <p className="mb-4 text-sm font-semibold text-accent">{a.category}</p>}
        <h1 className="font-display text-4xl font-semibold leading-[1.15] tracking-tight text-primary sm:text-5xl">
          {a.title}
        </h1>
        {a.summary && <p className="mt-6 text-xl leading-relaxed text-foreground/75">{a.summary}</p>}
        {date && (
          <time dateTime={a.publishedAt ?? ""} className="mt-6 block text-sm text-muted-foreground">
            {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </time>
        )}
      </header>

      {a.featuredImageUrl && (
        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-sm bg-muted">
          <Image
            src={a.featuredImageUrl}
            alt={a.imageAlt ?? a.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-article" dangerouslySetInnerHTML={{ __html: a.content }} />

      <footer className="mt-16 border-t border-border pt-8">
        <Link href="/" className="text-sm font-semibold text-primary hover:text-accent">
          ← Back to home
        </Link>
      </footer>
    </article>
  );
}
