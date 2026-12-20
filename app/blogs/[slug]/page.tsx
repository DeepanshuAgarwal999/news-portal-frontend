import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api } from "@/lib/axios";
import type { BlogResponse } from "@/types";

// The backend only serves blogs by UUID, so this route's param is the blog ID.
interface Props {
  params: Promise<{ slug: string }>;
}

async function fetchBlog(id: string): Promise<BlogResponse | null> {
  try {
    const { data } = await api.get<BlogResponse>(`/blogs/${id}`);
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = await fetchBlog(slug);
  if (!b) return { title: "Blog not found" };
  return {
    title: b.metaTitle ?? b.title,
    description: b.metaDescription ?? b.summary ?? undefined,
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const b = await fetchBlog(slug);
  if (!b) notFound();

  const date = b.publishedAt ? new Date(b.publishedAt) : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        {b.category && <p className="mb-4 text-sm font-semibold text-accent">{b.category}</p>}
        <h1 className="font-display text-4xl font-semibold leading-[1.15] tracking-tight text-primary sm:text-5xl">
          {b.title}
        </h1>
        {b.summary && <p className="mt-6 text-xl leading-relaxed text-foreground/75">{b.summary}</p>}
        {date && (
          <time dateTime={b.publishedAt ?? ""} className="mt-6 block text-sm text-muted-foreground">
            {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </time>
        )}
      </header>

      {b.featuredImageUrl && (
        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-sm bg-muted">
          <Image
            src={b.featuredImageUrl}
            alt={b.imageAlt ?? b.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-article">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{b.content}</ReactMarkdown>
      </div>

      <footer className="mt-16 border-t border-border pt-8">
        <Link href="/blogs" className="text-sm font-semibold text-primary hover:text-accent">
          ← All blogs
        </Link>
      </footer>
    </article>
  );
}
