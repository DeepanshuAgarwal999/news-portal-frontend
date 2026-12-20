import { api } from "@/lib/axios";
import type {
  Article,
  Blog,
  Category,
  ContentKind,
  EngagementAction,
  Magazine,
  PageInfo,
  PaginatedResponse,
  Testimonial,
} from "@/types";

export const EMPTY_PAGE: PageInfo = {
  number: 0,
  size: 12,
  totalElements: 0,
  totalPages: 0,
};

export function getPageInfo<T>(data: PaginatedResponse<T> | undefined): PageInfo {
  if (!data) return EMPTY_PAGE;
  return data.page ?? {
    number: data.number ?? 0,
    size: data.size ?? data.content?.length ?? 12,
    totalElements: data.totalElements ?? data.content?.length ?? 0,
    totalPages: data.totalPages ?? (data.content?.length ? 1 : 0),
  };
}

async function getPage<T>(path: string, page = 0, size = 12) {
  const { data } = await api.get<PaginatedResponse<T>>(path, {
    params: { page, size, sort: "createdAt,DESC" },
  });
  return { items: data.content ?? [], page: getPageInfo(data) };
}

export const publicApi = {
  articles: (page = 0, size = 12) => getPage<Article>("/articles", page, size),
  article: (slug: string) => api.get<Article>(`/articles/${encodeURIComponent(slug)}`).then((r) => r.data),
  blogs: (page = 0, size = 12) => getPage<Blog>("/blogs", page, size),
  blog: (id: string) => api.get<Blog>(`/blogs/${encodeURIComponent(id)}`).then((r) => r.data),
  magazines: (page = 0, size = 12) => getPage<Magazine>("/magazines", page, size),
  magazine: (slug: string) => api.get<Magazine>(`/magazines/${encodeURIComponent(slug)}`).then((r) => r.data),
  categories: () => api.get<Category[]>("/categories").then((r) => r.data ?? []),
  testimonials: () => api.get<Testimonial[]>("/testimonials").then((r) => r.data ?? []),
  subscribe: (email: string) => api.post<void>("/newsletter/subscribe", { email }),
  engage: (kind: ContentKind, id: string, action: EngagementAction) =>
    api.post<void>(`/${kind}/${encodeURIComponent(id)}/${action}`),
};
