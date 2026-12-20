export interface PageInfo {
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

/** Supports both Spring Data Page representations used by the backend. */
export interface PaginatedResponse<T> {
  content: T[];
  page?: PageInfo;
  number?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  first?: boolean;
  last?: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  category: string;
  subCategory: string | null;
  featuredImageUrl: string | null;
  metaDescription: string | null;
  metaTitle: string | null;
  metaKeywords: string | null;
  imageAlt: string | null;
  status: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Blog extends Omit<Article, "status"> {
  status: string;
}

export interface Magazine {
  id: string;
  name: string;
  slug: string;
  featuredImageUrl: string | null;
  content: string;
  category: string | null;
  status: number | null;
  metaTitle: string | null;
  metaDescription: string | null;
  metaKeywords: string | null;
  imageAlt: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubCategory {
  id: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
  subCategories: SubCategory[];
}

export interface Testimonial {
  id: number;
  clientName: string;
  clientTitle: string;
  company: string;
  quote: string;
  avatarUrl: string | null;
  displayOrder: number | null;
  createdAt: string;
  updatedAt: string;
}

// Backwards-compatible aliases for existing imports.
export type ArticleResponse = Article;
export type BlogResponse = Blog;
export type MagazineResponse = Magazine;

export type ContentKind = "articles" | "blogs" | "magazines";
export type EngagementAction = "like" | "share" | "view";
