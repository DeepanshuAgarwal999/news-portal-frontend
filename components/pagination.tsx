import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  category?: string;
}

export function Pagination({ basePath, page, totalPages, category }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (target: number) => {
    const params = new URLSearchParams();
    if (target > 0) params.set("page", String(target));
    if (category) params.set("category", category);
    const query = params.toString();
    return `${basePath}${query ? `?${query}` : ""}`;
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i)
    .filter((i) => i === 0 || i === totalPages - 1 || Math.abs(i - page) <= 1);

  return (
    <nav className="mt-14 flex items-center justify-center gap-2" aria-label="Pagination">
      <Link
        href={href(Math.max(0, page - 1))}
        aria-disabled={page === 0}
        tabIndex={page === 0 ? -1 : undefined}
        className={cn("mr-2 inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-bold", page === 0 ? "pointer-events-none opacity-35" : "hover:border-accent hover:text-accent")}
      >
        <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Previous</span>
      </Link>
      {pages.map((item, index) => {
        const previous = pages[index - 1];
        return (
          <span key={item} className="flex items-center gap-2">
            {previous !== undefined && item - previous > 1 && <span className="px-1 text-muted-foreground">…</span>}
            <Link
              href={href(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn("flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold", item === page ? "bg-primary text-primary-foreground" : "border hover:border-accent hover:text-accent")}
            >
              {item + 1}
            </Link>
          </span>
        );
      })}
      <Link
        href={href(Math.min(totalPages - 1, page + 1))}
        aria-disabled={page >= totalPages - 1}
        tabIndex={page >= totalPages - 1 ? -1 : undefined}
        className={cn("ml-2 inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-bold", page >= totalPages - 1 ? "pointer-events-none opacity-35" : "hover:border-accent hover:text-accent")}
      >
        <span className="hidden sm:inline">Next</span> <ArrowRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
