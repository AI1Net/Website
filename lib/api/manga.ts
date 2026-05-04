import { fetcher } from "./client"
import type { MangaSearchResult, MangaInfo, MangaPage, PaginatedResponse } from "@/lib/types"

const API_BASE = "https://consumnet-api-three.vercel.app"

export type MangaProvider = "mangadex" | "mangahere" | "mangapill" | "mangareader"

// Provider-specific endpoints
const providerEndpoints: Record<
  MangaProvider,
  {
    search: (query: string) => string
    info: (id: string) => string
    read: (chapterId: string) => string
    infoIsQuery: boolean
    readIsQuery: boolean
  }
> = {
  mangadex: {
    search: (q) => `/manga/mangadex/${encodeURIComponent(q)}`,
    info: (id) => `/manga/mangadex/info/${encodeURIComponent(id)}`,
    read: (id) => `/manga/mangadex/read/${encodeURIComponent(id)}`,
    infoIsQuery: false,
    readIsQuery: false,
  },
  mangahere: {
    search: (q) => `/manga/mangahere/${encodeURIComponent(q)}`,
    info: (id) => `/manga/mangahere/info?id=${encodeURIComponent(id)}`,
    read: (id) => `/manga/mangahere/read?chapterId=${encodeURIComponent(id)}`,
    infoIsQuery: true,
    readIsQuery: true,
  },
  mangapill: {
    search: (q) => `/manga/mangapill/${encodeURIComponent(q)}`,
    info: (id) => `/manga/mangapill/info?id=${encodeURIComponent(id)}`,
    read: (id) => `/manga/mangapill/read?chapterId=${encodeURIComponent(id)}`,
    infoIsQuery: true,
    readIsQuery: true,
  },
  mangareader: {
    search: (q) => `/manga/mangareader/${encodeURIComponent(q)}`,
    info: (id) => `/manga/mangareader/info?id=${encodeURIComponent(id)}`,
    read: (id) => `/manga/mangareader/read?chapterId=${encodeURIComponent(id)}`,
    infoIsQuery: true,
    readIsQuery: true,
  },
}

// Search manga with provider support
export async function searchManga(
  query: string,
  provider: MangaProvider = "mangadex",
): Promise<PaginatedResponse<MangaSearchResult>> {
  const endpoint = providerEndpoints[provider]
  return fetcher(endpoint.search(query))
}

// Get manga info - tries to get all chapters from multiple sources if needed
export async function getMangaInfo(id: string, provider: MangaProvider = "mangadex"): Promise<MangaInfo> {
  const endpoint = providerEndpoints[provider]

  // Try main provider first
  try {
    const data = await fetcher<MangaInfo>(endpoint.info(id))

    // If we get a good response with chapters, return it
    if (data && data.chapters && data.chapters.length > 0) {
      // Store provider info for later use
      return { ...data, provider }
    }
    return { ...data, provider }
  } catch (error) {
    // If main provider fails, try query parameter format for mangadex
    if (provider === "mangadex") {
      try {
        const data = await fetcher<MangaInfo>(`/manga/mangadex/info?id=${encodeURIComponent(id)}`)
        return { ...data, provider }
      } catch {
        throw error
      }
    }
    throw error
  }
}

export async function getMangaInfoWithFullChapters(
  id: string,
  title: string,
  provider: MangaProvider = "mangadex",
): Promise<MangaInfo> {
  // First get from primary provider
  const primaryData = await getMangaInfo(id, provider)

  // If we have enough chapters (>50), assume it's complete
  if (primaryData.chapters && primaryData.chapters.length > 50) {
    return primaryData
  }

  // Otherwise, try other providers to find more chapters
  const alternativeProviders: MangaProvider[] = ["mangahere", "mangapill", "mangareader"].filter(
    (p) => p !== provider,
  ) as MangaProvider[]

  for (const altProvider of alternativeProviders) {
    try {
      // Search for the manga by title on alternative provider
      const searchResult = await searchManga(title, altProvider)

      if (searchResult.results && searchResult.results.length > 0) {
        // Find best match (case-insensitive title match)
        const bestMatch =
          searchResult.results.find(
            (r) =>
              r.title?.toLowerCase().includes(title.toLowerCase().split(" ")[0]) ||
              title.toLowerCase().includes(r.title?.toLowerCase().split(" ")[0] || ""),
          ) || searchResult.results[0]

        if (bestMatch) {
          const altData = await getMangaInfo(bestMatch.id, altProvider)

          // If alternative has more chapters, use it but keep original cover
          if (altData.chapters && altData.chapters.length > (primaryData.chapters?.length || 0)) {
            return {
              ...primaryData,
              chapters: altData.chapters,
              provider: altProvider,
              alternativeId: bestMatch.id,
            }
          }
        }
      }
    } catch {
      // Continue to next provider on failure
      continue
    }
  }

  return primaryData
}

export async function getMangaChapterPages(
  chapterId: string,
  provider: MangaProvider = "mangadex",
): Promise<MangaPage[]> {
  const endpoint = providerEndpoints[provider]

  try {
    const data = await fetcher<MangaPage[]>(endpoint.read(chapterId))

    // Add provider and headerForImage info for proxy usage
    return (data || []).map((page) => ({
      ...page,
      provider,
    }))
  } catch (error) {
    console.error(`Error fetching from ${provider}:`, error)
    throw error
  }
}

export function getProxiedImageUrl(originalUrl: string, headerForImage?: string): string {
  // If no special headers needed, return original
  if (!headerForImage) {
    return originalUrl
  }

  // Use our proxy API route
  const params = new URLSearchParams({
    url: originalUrl,
    referer: headerForImage,
  })

  return `/api/manga-image?${params.toString()}`
}
