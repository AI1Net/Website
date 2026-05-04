// Base types
export interface SearchResult {
  id: string
  title: string
  image?: string
  altTitles?: string[]
  headerForImage?: { Referer?: string } | string
}

// Manga types
export interface MangaSearchResult extends SearchResult {
  status?: string
  genres?: string[]
}

export interface MangaInfo {
  id: string
  title: string
  altTitles?: string[]
  description?: string
  genres?: string[]
  status?: string
  releaseDate?: string
  headerForImage?: string
  image?: string
  chapters: MangaChapter[]
  provider?: string
  alternativeId?: string
}

export interface MangaChapter {
  id: string
  title: string
  releaseDate?: string
  chapterNumber?: string
  pages?: number
}

export interface MangaPage {
  page: number
  img: string
  headerForImage?: string
  provider?: string
}

// Light Novel types
export interface NovelSearchResult extends SearchResult {
  author?: string
  url?: string
}

export interface NovelInfo {
  id: string
  title: string
  cover?: string
  author?: string
  description?: string
  genres?: string[]
  status?: string
  chapters: NovelChapter[]
}

export interface NovelChapter {
  id: string
  title: string
  releaseDate?: string
}

export interface NovelContent {
  chapterId: string
  chapterTitle: string
  content: string
}

// Anime types
export interface AnimeSearchResult extends SearchResult {
  releaseDate?: string
  subOrDub?: string
}

export interface AnimeInfo {
  id: string
  title: string
  url?: string
  image?: string
  releaseDate?: string
  description?: string
  genres?: string[]
  subOrDub?: string
  type?: string
  status?: string
  otherName?: string
  totalEpisodes?: number
  episodes: AnimeEpisode[]
}

export interface AnimeEpisode {
  id: string
  number: number
  url?: string
}

export interface AnimeStreamingLinks {
  headers?: { Referer: string }
  sources: AnimeSource[]
  download?: string
}

export interface AnimeSource {
  url: string
  isM3U8: boolean
  quality: string
}

// News types
export interface NewsItem {
  id?: string
  title: string
  url?: string
  uploadedAt?: string
  topics?: string[]
  preview?: {
    intro?: string
    full?: string
  }
  thumbnail?: string
}

// User data types
export interface Bookmark {
  id: string
  type: "manga" | "novel" | "anime"
  title: string
  image?: string
  addedAt: number
}

export interface ReadingProgress {
  id: string
  type: "manga" | "novel" | "anime"
  title: string
  image?: string
  lastChapterId?: string
  lastChapterTitle?: string
  lastEpisodeId?: string
  lastEpisodeNumber?: number
  progress?: number
  updatedAt: number
}

// API Response types
export interface PaginatedResponse<T> {
  currentPage: number
  hasNextPage: boolean
  results: T[]
}
