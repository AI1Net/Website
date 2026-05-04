"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { BookOpen, Bookmark, BookmarkCheck, Clock, Tag, Loader2, AlertCircle, RefreshCw, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChapterList } from "@/components/manga/chapter-list"
import { getMangaInfo, searchManga } from "@/lib/api/manga"
import type { MangaProvider } from "@/lib/api/manga"
import { useAppStore } from "@/lib/store/app-store"
import type { MangaInfo } from "@/lib/types"

interface MangaDetailsProps {
  mangaId: string
}

function getLocalizedString(value: unknown, preferredLang = "en"): string {
  if (!value) return ""
  if (typeof value === "string") return value
  if (typeof value === "object" && value !== null) {
    const obj = value as Record<string, string>
    // Try preferred language first, then English, then first available
    return obj[preferredLang] || obj["en"] || Object.values(obj)[0] || ""
  }
  return String(value)
}

function getAltTitles(altTitles: unknown): string[] {
  if (!altTitles || !Array.isArray(altTitles)) return []
  return altTitles
    .map((item) => {
      if (typeof item === "string") return item
      if (typeof item === "object" && item !== null) {
        return Object.values(item)[0] as string
      }
      return ""
    })
    .filter(Boolean)
}

const PROVIDERS: { value: MangaProvider; label: string }[] = [
  { value: "mangadex", label: "MangaDex" },
  { value: "mangahere", label: "MangaHere" },
  { value: "mangapill", label: "MangaPill" },
  { value: "mangareader", label: "MangaReader" },
]

export function MangaDetails({ mangaId }: MangaDetailsProps) {
  const [manga, setManga] = useState<MangaInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProvider, setSelectedProvider] = useState<MangaProvider>("mangadex")
  const [providerMangaId, setProviderMangaId] = useState<string>(mangaId)
  const [switchingProvider, setSwitchingProvider] = useState(false)

  const { isBookmarked, addBookmark, removeBookmark, getProgress } = useAppStore()
  const bookmarked = isBookmarked(mangaId, "manga")
  const progress = getProgress(mangaId, "manga")

  const fetchManga = async (provider: MangaProvider = selectedProvider, id: string = providerMangaId) => {
    setLoading(true)
    setError(null)
    try {
      const data = await getMangaInfo(id, provider)
      if (!data || (!data.title && !data.id)) {
        throw new Error("Invalid data received from API")
      }
      setManga({ ...data, provider })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load manga details"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchManga("mangadex", mangaId)
  }, [mangaId])

  const handleProviderChange = async (newProvider: MangaProvider) => {
    if (newProvider === selectedProvider) return

    setSwitchingProvider(true)
    setSelectedProvider(newProvider)

    try {
      if (newProvider === "mangadex") {
        setProviderMangaId(mangaId)
        await fetchManga(newProvider, mangaId)
      } else {
        const title = getLocalizedString(manga?.title) || mangaId
        const searchResult = await searchManga(title, newProvider)

        if (searchResult.results && searchResult.results.length > 0) {
          const titleLower = title.toLowerCase()
          const bestMatch =
            searchResult.results.find((r) => r.title?.toLowerCase().includes(titleLower.split(" ")[0])) ||
            searchResult.results[0]

          setProviderMangaId(bestMatch.id)
          await fetchManga(newProvider, bestMatch.id)
        } else {
          throw new Error(`Manga not found on ${newProvider}`)
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : `Failed to load from ${newProvider}`
      setError(errorMessage)
      setSelectedProvider((manga?.provider as MangaProvider) || "mangadex")
    } finally {
      setSwitchingProvider(false)
    }
  }

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(mangaId, "manga")
    } else {
      addBookmark({
        id: mangaId,
        type: "manga",
        title: manga?.title || "",
        image: manga?.image,
      })
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading manga details...</p>
      </div>
    )
  }

  if (error || !manga) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="neo-border neo-shadow mx-auto max-w-md bg-destructive/10 p-8 text-center">
          <AlertCircle className="mx-auto mb-4 h-12 w-12 text-destructive" />
          <p className="font-display text-xl text-destructive mb-2">Failed to Load Manga</p>
          <p className="text-sm text-muted-foreground mb-4">{error || "Manga not found"}</p>
          <p className="text-xs text-muted-foreground mb-4">ID: {mangaId}</p>
          <Button onClick={() => fetchManga()} variant="outline" className="neo-border neo-hover gap-2 bg-transparent">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Server className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm font-medium">Source:</span>
          <Select
            value={selectedProvider}
            onValueChange={(value) => handleProviderChange(value as MangaProvider)}
            disabled={switchingProvider}
          >
            <SelectTrigger className="neo-border w-[160px] bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="neo-border">
              {PROVIDERS.map((provider) => (
                <SelectItem key={provider.value} value={provider.value}>
                  {provider.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {switchingProvider && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
        </div>

        {manga.chapters && (
          <Badge variant="outline" className="neo-border">
            {manga.chapters.length} chapters from {PROVIDERS.find((p) => p.value === selectedProvider)?.label}
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Cover Image */}
        <div className="shrink-0">
          <div className="neo-border neo-shadow relative mx-auto aspect-[3/4] w-64 overflow-hidden bg-muted lg:w-80">
            {manga.image ? (
              <Image
                src={manga.image || "/placeholder.svg"}
                alt={manga.title}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <BookOpen className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-4 flex gap-2">
            <Button
              onClick={handleBookmark}
              variant={bookmarked ? "default" : "outline"}
              className="neo-border neo-hover neo-shadow-sm flex-1 gap-2"
            >
              {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </Button>
          </div>

          {/* Progress indicator */}
          {progress && (
            <div className="neo-border mt-4 bg-secondary p-3">
              <p className="text-sm font-medium">Continue Reading</p>
              <p className="text-xs text-muted-foreground">{progress.lastChapterTitle || "Chapter in progress"}</p>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="font-display text-2xl uppercase tracking-tight md:text-3xl lg:text-4xl text-balance">
              {getLocalizedString(manga.title)}
            </h1>
            {manga.altTitles && manga.altTitles.length > 0 && (
              <p className="mt-2 text-muted-foreground">{getAltTitles(manga.altTitles).slice(0, 2).join(" / ")}</p>
            )}
          </div>

          {/* Genres */}
          {manga.genres && manga.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {manga.genres.map((genre, index) => (
                <Badge key={index} variant="secondary" className="neo-border bg-secondary">
                  <Tag className="mr-1 h-3 w-3" />
                  {getLocalizedString(genre)}
                </Badge>
              ))}
            </div>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm">
            {manga.chapters && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span>{manga.chapters.length} Chapters</span>
              </div>
            )}
            {manga.status && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <Clock className="h-4 w-4 text-accent" />
                <span>{getLocalizedString(manga.status)}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {manga.description && (
            <div className="neo-border bg-card p-4">
              <h2 className="mb-2 font-display text-lg">Synopsis</h2>
              <p className="whitespace-pre-line text-muted-foreground">{getLocalizedString(manga.description)}</p>
            </div>
          )}
        </div>
      </div>

      {/* Chapters */}
      {manga.chapters && manga.chapters.length > 0 && (
        <div className="mt-12">
          <ChapterList
            chapters={manga.chapters}
            mangaId={providerMangaId}
            mangaTitle={getLocalizedString(manga.title)}
            provider={selectedProvider}
          />
        </div>
      )}
    </div>
  )
}
