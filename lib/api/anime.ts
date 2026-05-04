import { fetcher } from "./client"
import type { AnimeSearchResult, AnimeInfo, AnimeStreamingLinks, PaginatedResponse } from "@/lib/types"

export async function searchAnime(query: string): Promise<PaginatedResponse<AnimeSearchResult>> {
  return fetcher(`/anime/gogoanime/${encodeURIComponent(query)}`)
}

export async function getAnimeInfo(id: string): Promise<AnimeInfo> {
  return fetcher(`/anime/gogoanime/info/${encodeURIComponent(id)}`)
}

export async function getAnimeStreamingLinks(episodeId: string): Promise<AnimeStreamingLinks> {
  return fetcher(`/anime/gogoanime/watch/${encodeURIComponent(episodeId)}`)
}

export async function getRecentAnime(page = 1): Promise<PaginatedResponse<AnimeSearchResult>> {
  return fetcher(`/anime/gogoanime/recent-episodes?page=${page}`)
}

export async function getTopAiring(page = 1): Promise<PaginatedResponse<AnimeSearchResult>> {
  return fetcher(`/anime/gogoanime/top-airing?page=${page}`)
}
