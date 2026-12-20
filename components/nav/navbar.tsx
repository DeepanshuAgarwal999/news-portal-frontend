"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useQuery} from "@tanstack/react-query";
import {ArrowRight, Menu, Search, X} from "lucide-react";
import {publicApi} from "@/lib/public-api";
import {cn} from "@/lib/utils";
import {useDebounced} from "@/lib/hooks";

const NAV_ITEMS = [
    {label: "Home", href: "/"},
    {label: "Articles", href: "/articles"},
    {label: "Magazines", href: "/magazines"},
    {label: "Blogs", href: "/blogs"},
];

export function Navbar() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchResults, setSearchResults] = useState<Array<{
        id: string;
        title: string;
        slug: string;
        source: string;
        preview: string;
        publishedAt: string;
        url: string
    }>>([]);
    const [searchError, setSearchError] = useState<string | null>(null);
    const debouncedQuery = useDebounced(query, 300);
    const pathname = usePathname();
    const router = useRouter();
    const {data: categories = []} = useQuery({
        queryKey: ["categories"],
        queryFn: publicApi.categories,
        staleTime: 1000 * 60 * 30,
    });

    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    useEffect(() => {
        document.body.style.overflow = searchOpen ? "hidden" : "";
        const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setSearchOpen(false);
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [searchOpen]);

    useEffect(() => {
        if (!debouncedQuery.trim()) {
            setSearchResults([]);
            setSearchError(null);
            return;
        }

        fetch(`/api/v1/search?query=${encodeURIComponent(debouncedQuery)}&searchType=fulltext`)
            .then(async (response) => {
                if (!response.ok) throw new Error("Search failed");
                const result = await response.json();
                setSearchResults(result);
                setSearchError(null);
            })
            .catch((error) => {
                console.error("Search error:", error);
                setSearchError("Failed to perform search. Please try again.");
                setSearchResults([]);
            });
    }, [debouncedQuery]);

    function submit(event: FormEvent) {
        event.preventDefault();
        const value = query.trim();
        if (value) router.push(`/search?q=${encodeURIComponent(value)}`);
    }

    function handleSearchSubmit(event: FormEvent) {
        event.preventDefault();
        setSearchOpen(false);
    }

    return (
        <header
            className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-[0_1px_0_rgba(15,23,42,0.03)] backdrop-blur-xl">
            <div className="bg-primary text-primary-foreground">
                <div
                    className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-[10px] font-semibold uppercase tracking-[0.15em] sm:px-6 lg:px-8">
                    <p className="text-primary-foreground/65">Business <span
                        className="mx-2 text-accent">•</span> Technology <span
                        className="mx-2 text-accent">•</span> Leadership</p>
                    <div className="flex items-center gap-5">
                        <Link href="/about" className="hidden transition hover:text-accent sm:block">About us</Link>
                        <Link href="/contact" className="transition hover:text-accent">Contact</Link>
                    </div>
                </div>
            </div>

            <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
                <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="The Global News home">
                    <span
                        className="flex h-9 w-9 items-center justify-center rounded-sm bg-accent font-display text-xl font-bold text-white">G</span>
                    <span
                        className="font-display text-[1.45rem] font-bold tracking-[-0.035em] text-primary sm:text-[1.65rem]">The Global <span
                        className="text-accent">News</span></span>
                </Link>

                <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
                    {NAV_ITEMS.map((item) => {
                        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                        return (
                            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                                  className={cn("relative py-2 text-xs font-bold uppercase tracking-[0.08em] transition hover:text-accent", active ? "text-accent after:absolute after:inset-x-0 after:-bottom-[1.65rem] after:h-0.5 after:bg-accent" : "text-primary")}>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setOpen(true)}
                            className="hidden h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-secondary lg:hidden"
                            aria-label="Open menu" aria-expanded={open}><Menu className="h-5 w-5"/></button>
                    <button
                        type="button"
                        onClick={() => setSearchOpen(true)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-primary transition hover:bg-secondary hover:text-accent"
                        aria-label="Search stories"
                    >
                        <Search className="h-[18px] w-[18px]"/>
                    </button>
                    <Link href="/#newsletter"
                          className="hidden h-10 items-center gap-2 rounded-full bg-primary px-5 text-[11px] font-extrabold uppercase tracking-wider text-primary-foreground transition hover:bg-accent sm:inline-flex">
                        Subscribe <ArrowRight className="h-3.5 w-3.5"/>
                    </Link>
                </div>

                {open && (
                    <div className="fixed inset-0 z-[70] overflow-y-auto bg-background lg:hidden" role="dialog"
                         aria-modal="true" aria-label="Navigation menu">
                        <div className="flex h-20 items-center justify-between border-b px-4 sm:px-6">
                            <span className="font-display text-2xl font-semibold text-primary">Explore the news</span>
                            <button type="button" onClick={() => setOpen(false)}
                                    className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
                                    aria-label="Close menu"><X className="h-5 w-5"/></button>
                        </div>
                        <div className="px-4 py-7 sm:px-6">
                            <form onSubmit={submit} className="relative mb-8">
                                <Search
                                    className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
                                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
                                       placeholder="Search stories…" aria-label="Search stories"
                                       className="h-12 w-full rounded-full border bg-secondary/40 pl-11 pr-4 text-sm outline-none focus:border-accent"/>
                            </form>
                            <nav className="divide-y divide-border">
                                {NAV_ITEMS.map((item) => <Link key={item.href} href={item.href}
                                                               className="flex items-center justify-between py-4 font-display text-3xl font-semibold text-primary hover:text-accent">{item.label}<ArrowRight
                                    className="h-5 w-5 text-accent"/></Link>)}
                            </nav>
                            {categories.length > 0 && <div className="mt-8"><p
                                className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Topics</p>
                                <div className="flex flex-wrap gap-2">{categories.map((category) => <Link
                                    key={category.id} href={`/articles?category=${encodeURIComponent(category.name)}`}
                                    className="rounded-full border px-4 py-2 text-xs font-semibold hover:border-accent hover:text-accent">{category.name}</Link>)}</div>
                            </div>}
                            <div className="mt-9 flex gap-6 text-xs font-bold uppercase tracking-wider"><Link
                                href="/about">About</Link><Link href="/contact">Contact</Link></div>
                        </div>
                    </div>
                )}

                {searchOpen && (
                    <div className="fixed inset-0 z-[80] overflow-y-auto bg-background md:hidden" role="dialog"
                         aria-modal="true" aria-label="Search">
                        <div className="flex h-20 items-center justify-between border-b px-4 sm:px-6">
                            <span className="font-display text-2xl font-semibold text-primary">Search</span>
                            <button type="button" onClick={() => setSearchOpen(false)}
                                    className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
                                    aria-label="Close search"><X className="h-5 w-5"/></button>
                        </div>
                        <div className="px-4 py-6 sm:px-8">
                            <form onSubmit={handleSearchSubmit} className="relative mb-6">
                                <Search
                                    className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder="Search articles, magazines, and blogs..."
                                    aria-label="Search stories"
                                    className="h-12 w-full rounded-full border bg-secondary/40 pl-12 pr-4 text-sm outline-none focus:border-accent"
                                />
                            </form>
                            {searchError && (
                                <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">
                                    {searchError}
                                </div>
                            )}
                            {searchResults.length > 0 && (
                                <div className="space-y-3 max-h-80 overflow-y-auto">
                                    {searchResults.map((result) => (
                                        <div key={result.id}
                                             className="p-3 rounded border border-border hover:bg-accent/5 transition">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-medium truncate">{result.title}</h3>
                                                <p className="text-sm text-muted-foreground truncate line-clamp-2">{result.preview}</p>
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                <span>{result.source}</span>
                                                <span className="separator mx-1"></span>
                                                <span>{result.publishedAt}</span>
                                            </div>
                                            <a
                                                href={result.url}
                                                className="mt-2 text-primary hover:underline text-sm"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Read article
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {!searchResults.length && !searchError && (
                                <p className="text-muted-foreground text-sm">No results found</p>
                            )}
                        </div>
                    </div>
                )}
            </div>

        </header>
    )
}

