import { Metadata } from "next";
import { notFound } from "next/navigation";
import { api } from "@/lib/axios";
import type { ArticleResponse } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { data } = await api.get<ArticleResponse>(`/articles/${slug}`);

    return {
      title: data.metaTitle ?? data.title,
      description: data.metaDescription ?? data.summary ?? undefined,
      openGraph: {
        title: data.metaTitle ?? data.title,
        description: data.metaDescription ?? data.summary ?? undefined,
        type: "article",
        publishedTime: data.publishedAt ?? undefined,
        images: data.featuredImageUrl
          ? [{ url: data.featuredImageUrl }]
          : [],
      },
    };
  } catch {
    return {
      title: "Article Not Found",
      description: "The article you are looking for does not exist.",
    };
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  try {
    const { data } = await api.get<ArticleResponse>(`/articles/${slug}`);

    if (!data) return notFound();

    return (
      <article className="max-w-2xl mx-auto py-12 px-4">
        <header className="mb-8">
          {data.category && (
            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-3">
              {data.category}
            </span>
          )}
          <h1 className="text-4xl font-bold mb-6">{data.title}</h1>
          {data.metaDescription && (
            <p className="text-lg text-muted-foreground mb-6">
              {data.metaDescription}
            </p>
          )}
        </header>

        <div
          className="prose prose-lg max-w-none text-foreground"
          dangerouslySetInnerHTML={{ __html: data.content }}
        />

        <footer className="mt-12 pt-6 border-t">
          <p className="text-sm text-muted-foreground">
            Published{" "}
            <time dateTime={data.publishedAt || data.createdAt}>
              {new Date(data.publishedAt || data.createdAt).toLocaleDateString()}
            </time>
          </p>
        </footer>
      </article>
    );
  } catch {
    return notFound();
  }
}
