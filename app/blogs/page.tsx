import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { api } from "@/lib/axios";
import type { BlogResponse, PaginatedResponse } from "@/types";

export const metadata = {
  title: "Blogs",
  description: "Opinion and analysis from our blog.",
};

export default async function BlogsPage() {
  let blogs: BlogResponse[] = [];
  try {
    const { data } = await api.get<PaginatedResponse<BlogResponse>>("/blogs");
    blogs = data.content ?? [];
  } catch {
    blogs = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-12 border-b border-border pb-8">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-primary">Blogs</h1>
        <p className="mt-3 text-muted-foreground">Opinion and analysis from our writers.</p>
      </header>

      {blogs.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No posts yet. Check back soon.</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <li key={b.id}>
              <Link href={`/blogs/${b.id}`} className="group block">
                {b.featuredImageUrl && (
                  <div className="relative mb-3 h-48 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={b.featuredImageUrl}
                      alt={b.imageAlt ?? b.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                  </div>
                )}
                {b.category && (
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">{b.category}</p>
                )}
                <h2 className="font-display text-2xl font-semibold leading-snug text-primary group-hover:underline decoration-accent underline-offset-4">
                  {b.title}
                </h2>
                {b.summary && <p className="mt-3 line-clamp-3 text-sm text-foreground/70">{b.summary}</p>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
