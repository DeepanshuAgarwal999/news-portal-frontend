import Image from "next/image";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { SectionHeading } from "@/components/section-heading";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;
  const ordered = [...testimonials].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999)).slice(0, 3);

  return (
    <section className="bg-secondary/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Trusted by leaders" title="In their own words" description="What partners and readers say about our journalism and editorial collaborations." />
        <div className="grid gap-6 lg:grid-cols-3">
          {ordered.map((testimonial) => (
            <figure key={testimonial.id} className="flex flex-col rounded-xl border border-primary/10 bg-background p-7 shadow-sm">
              <Quote className="h-8 w-8 fill-accent/10 text-accent" />
              <blockquote className="mt-5 flex-1 font-display text-xl leading-8 text-primary">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-5">
                {testimonial.avatarUrl ? (
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-secondary"><Image src={testimonial.avatarUrl} alt="" fill sizes="44px" className="object-cover" /></span>
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">{testimonial.clientName.charAt(0)}</span>
                )}
                <span>
                  <span className="block text-sm font-bold text-primary">{testimonial.clientName}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{[testimonial.clientTitle, testimonial.company].filter(Boolean).join(" · ")}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
