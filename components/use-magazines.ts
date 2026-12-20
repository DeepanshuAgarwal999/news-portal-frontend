import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { MagazineResponse, PaginatedResponse } from "@/types";

export interface UseMagazinesOptions {
  enabled?: boolean;
}

export function useMagazines(options: UseMagazinesOptions = {}) {
  const query = useQuery({
    queryKey: ["magazines"],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResponse<MagazineResponse>>("/magazines");
      return data.content ?? [];
    },
    staleTime: 1000 * 60 * 5,
    ...options,
  });
  return {
    magazines: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
  };
}
