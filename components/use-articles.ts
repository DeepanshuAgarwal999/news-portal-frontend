import {useQuery} from "@tanstack/react-query";
import {api} from "@/lib/axios";
import type {ArticleResponse, PaginatedResponse} from "@/types";

export interface UseArticlesOptions {
    enabled?: boolean;
}

export function useArticles(options: UseArticlesOptions = {}) {
    const {data: articles, isLoading, error} = useQuery({
        queryKey: ["articles"],
        queryFn: async () => {
            const {data} = await api.get<PaginatedResponse<ArticleResponse>>("/articles");
            return data;
        },
        staleTime: 1000 * 60 * 5,
        ...options,
    });
    return {
        articles: articles?.content || [],
        page: articles?.page,
        isLoading,
        error
    }
}
