import Link from "next/link";
import { Newspaper } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function EmptyState({
  title = "Stories are on the way",
  description = "Our newsroom is preparing new coverage. Please check back shortly.",
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-primary/20 bg-secondary/30 px-6 py-20 text-center">
      <Newspaper className="mx-auto mb-5 h-9 w-9 text-accent" />
      <h2 className="font-display text-2xl font-semibold text-primary">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-accent">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
