import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section";
import { MagazineCarousel } from "@/components/sections/magazine-carousel";
import { NewsSection } from "@/components/sections/news-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { NewsletterCta } from "@/components/sections/newsletter-cta";
import { SectionHeading } from "@/components/section-heading";
import { StoryCard } from "@/components/story-card";
import { publicApi } from "@/lib/public-api";
import { BreakingNewsTicker } from "@/components/sections/breaking-news-ticker";
import { CategoryNewsSection } from "@/components/sections/category-news-section";
import { TrendingSection } from "@/components/sections/trending-section";

export const dynamic = "force-dynamic";

function value<T>(result: PromiseSettledResult<T>, fallback: T): T {
  return result.status === "fulfilled" ? result.value : fallback;
}

export default async function HomePage() {
  const [articleResult, blogResult, magazineResult, categoryResult, testimonialResult] = await Promise.allSettled([
    publicApi.articles(0, 20),
    publicApi.blogs(0, 3),
    publicApi.magazines(0, 8),
    publicApi.categories(),
    publicApi.testimonials(),
  ]);

  const articles = value(articleResult, { items: [], page: undefined } as never).items ?? [];
  const blogs = value(blogResult, { items: [], page: undefined } as never).items ?? [];
  const magazines = value(magazineResult, { items: [], page: undefined } as never).items ?? [];
  const categories = value(categoryResult, []);
  const testimonials = value(testimonialResult, []);

  // Group articles by category for category sections
  const articlesByCategory = new Map<string, typeof articles>();
  for (const category of categories) {
    articlesByCategory.set(
      category.name,
      articles.filter((a) => a.category?.toLowerCase() === category.name.toLowerCase()),
    );
  }

  const topCategories = categories.slice(0, 3);
  const trendingArticles = [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.createdAt).getTime() -
      new Date(a.publishedAt ?? a.createdAt).getTime(),
  ).slice(0, 6);

  return (
    <>
      <BreakingNewsTicker articles={articles} />

      <HeroSection articles={articles} />

      {categories.length > 0 && (
        <nav aria-label="Popular topics" className="border-y border-border bg-secondary/30">
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:px-6 lg:px-8">
            <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">Discover topics</span>
            {categories.slice(0, 7).map((category) => (
              <Link key={category.id} href={`/articles?category=${encodeURIComponent(category.name)}`} className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-primary hover:text-accent">
                {category.name}<ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </nav>
      )}

      <NewsSection
        articles={articles.slice(0, 6)}
        title="Latest articles"
        subtitle="Reporting, analysis and fresh perspectives from our global contributors."
        viewAllHref="/articles"
        viewAllLabel="All articles"
      />

      {topCategories.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-y-16 lg:grid-cols-3 lg:gap-x-8">
            {topCategories.map((category) => {
              const catArticles = articlesByCategory.get(category.name) ?? [];
              return catArticles.length > 0 ? (
                <CategoryNewsSection
                  key={category.id}
                  category={category}
                  articles={catArticles}
                  viewAllHref={`/articles?category=${encodeURIComponent(category.name)}`}
                />
              ) : null;
            })}
          </div>
        </div>
      )}

      {trendingArticles.length > 0 && (
        <TrendingSection
          articles={trendingArticles}
          title="Trending now"
          subtitle="The stories our readers are following most closely this week."
          viewAllHref="/articles"
        />
      )}

      {blogs.length > 0 && (
        <section className="border-y border-border bg-white/45">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading eyebrow="Ideas & opinion" title="From the editorial blog" description="Personal perspectives and practical thinking from leaders, founders and our editorial team." href="/blogs" linkLabel="Read all blogs" />
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => <StoryCard key={blog.id} story={blog} href={`/blogs/${blog.id}`} />)}
            </div>
          </div>
        </section>
      )}

      <MagazineCarousel magazines={magazines} title="Explore our latest editions" subtitle="Curated stories and in-depth conversations, collected in beautiful digital editions." />
      <TestimonialsSection testimonials={testimonials} />
      <div id="newsletter"><NewsletterCta /></div>
    </>
  );
}
