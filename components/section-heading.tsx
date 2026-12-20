import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  inverse?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "Explore all",
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 flex flex-col gap-5 border-t-2 pt-5 sm:flex-row sm:items-end sm:justify-between ${inverse ? "border-white/80" : "border-primary"}`}>
      <div>
        {eyebrow && (
          <p className={`mb-2 text-[11px] font-bold uppercase tracking-[0.2em] ${inverse ? "text-white/60" : "text-accent"}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${inverse ? "text-white" : "text-primary"}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-3 max-w-2xl text-sm leading-6 ${inverse ? "text-white/65" : "text-muted-foreground"}`}>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={`group inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] ${inverse ? "text-white hover:text-accent" : "text-primary hover:text-accent"}`}
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
