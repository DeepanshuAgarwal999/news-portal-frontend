import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const EXPLORE = [
  { label: "Latest articles", href: "/articles" },
  { label: "Magazine editions", href: "/magazines" },
  { label: "Editorial blogs", href: "/blogs" },
  { label: "Search the archive", href: "/search" },
];

const COMPANY = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-[#0c1526] text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_0.75fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="font-display text-3xl font-semibold tracking-tight">The Global <span className="text-accent">News</span></Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">Independent perspectives on business, technology and leadership—connecting global ambition with ideas that create lasting impact.</p>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">Clarity in a changing world.</p>
        </div>
        <nav aria-label="Explore">
          <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">Explore</h2>
          <ul className="space-y-3.5">{EXPLORE.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-white/55 transition hover:text-accent">{item.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">Company</h2>
          <ul className="space-y-3.5">{COMPANY.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-white/55 transition hover:text-accent">{item.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">Start a conversation</h2>
          <p className="text-sm leading-6 text-white/55">For editorial partnerships, contributions and press enquiries.</p>
          <Link href="/contact" className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">Get in touch <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} The Global News. All rights reserved.</p>
          <p>Independent journalism. Global perspective.</p>
        </div>
      </div>
    </footer>
  );
}
