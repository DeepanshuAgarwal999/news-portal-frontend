import { Mail } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";

export function NewsletterCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-accent px-6 py-12 text-white sm:px-12 lg:px-16">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[50px] border-white/10" />
        <div className="relative grid items-center gap-9 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <Mail className="mb-5 h-7 w-7 text-white/80" />
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/90">The Sunday Briefing</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">The week, made clearer.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/90">One thoughtful email with the stories, people and ideas that matter. No noise, just signal.</p>
          </div>
          <NewsletterForm inverse />
        </div>
      </div>
    </section>
  );
}
