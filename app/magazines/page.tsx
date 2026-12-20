import Link from "next/link";
import { api } from "@/lib/axios";
import type { MagazineResponse, PaginatedResponse } from "@/types";

export const metadata = {
  title: "Magazines",
  description: "Browse our magazine issues.",
};

export default async function MagazinesPage() {
  let magazines: MagazineResponse[] = [];
  try {
    const { data } = await api.get<PaginatedResponse<MagazineResponse>>("/magazines");
    magazines = data.content ?? [];
  } catch {
    magazines = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-12 border-b border-border pb-8">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-primary">Magazines</h1>
        <p className="mt-3 text-muted-foreground">Our latest issues and special editions.</p>
      </header>

      {magazines.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No issues published yet.</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {magazines.map((m) => (
            <li key={m.id}>
              <Link href={`/magazines/${m.slug}`} className="group block">
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-primary shadow-sm">
                  {m.featuredImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.featuredImageUrl}
                      alt={m.imageAlt ?? m.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-primary group-hover:underline decoration-accent underline-offset-4">
                  {m.name}
                </h2>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
