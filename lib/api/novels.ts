import { fetcher } from "./client"
import type { NovelSearchResult, NovelInfo, NovelContent } from "@/lib/types"

interface NovelSearchResponse {
  results: NovelSearchResult[]
}

export async function searchNovels(query: string): Promise<NovelSearchResponse> {
  return fetcher(`/light-novels/readlightnovels/${encodeURIComponent(query)}`)
}

export async function getNovelInfo(id: string, chapterPage?: number): Promise<NovelInfo> {
  const params = new URLSearchParams({ id })
  if (chapterPage) params.append("chapterPage", chapterPage.toString())
  return fetcher(`/light-novels/readlightnovels/info?${params}`)
}

export async function getNovelChapter(chapterId: string): Promise<NovelContent> {
  return fetcher(`/light-novels/readlightnovels/read?chapterId=${encodeURIComponent(chapterId)}`)
}
