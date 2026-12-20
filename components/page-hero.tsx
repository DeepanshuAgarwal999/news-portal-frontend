interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <header className="border-b border-primary/15 bg-secondary/45">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-primary sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-foreground/65 sm:text-lg">{description}</p>
      </div>
    </header>
  );
}
