import Link from "next/link";
import { SearchClient } from "./search-client";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; source?: string; page?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const urlQuery = params.q || "";
  const urlSources = params.source || "all";
  const urlPage = params.page || "1";

  return (
    <SearchClient
      initialQuery={urlQuery}
      initialSources={urlSources}
      initialPage={urlPage}
    />
  );
}
