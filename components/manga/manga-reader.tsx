"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Settings,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Loader2,
  ArrowLeft,
  List,
  AlertTriangle,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getMangaChapterPages, getMangaInfo, getProxiedImageUrl } from "@/lib/api/manga"
import type { MangaProvider } from "@/lib/api/manga"
import { useAppStore } from "@/lib/store/app-store"
import type { MangaPage, MangaChapter } from "@/lib/types"

interface MangaReaderProps {
  chapterId: string
  mangaId: string
  mangaTitle: string
  provider?: MangaProvider
}

type ReadingMode = "vertical" | "single"

export function MangaReader({ chapterId, mangaId, mangaTitle, provider = "mangadex" }: MangaReaderProps) {
  const [pages, setPages] = useState<MangaPage[]>([])
  const [chapters, setChapters] = useState<MangaChapter[]>([])
  const [currentPage, setCurrentPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [readingMode, setReadingMode] = useState<ReadingMode>("vertical")
  const [zoom, setZoom] = useState(100)
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set())
  const [retryCount, setRetryCount] = useState(0)

  const { updateProgress } = useAppStore()

  // Find current chapter index and adjacent chapters
  const currentChapterIndex = chapters.findIndex((ch) => ch.id === chapterId)
  const currentChapter = chapters[currentChapterIndex]
  const prevChapter = chapters[currentChapterIndex + 1]
  const nextChapter = chapters[currentChapterIndex - 1]

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    setImageErrors(new Set())

    try {
      // Fetch pages and manga info in parallel
      const [pagesData, mangaData] = await Promise.all([
        getMangaChapterPages(chapterId, provider),
        mangaId ? getMangaInfo(mangaId, provider).catch(() => null) : null,
      ])

      if (!pagesData || pagesData.length === 0) {
        setError("No pages found for this chapter")
        return
      }

      setPages(pagesData)

      if (mangaData?.chapters) {
        setChapters(mangaData.chapters)
      }

      // Update progress
      if (mangaId) {
        updateProgress({
          id: mangaId,
          type: "manga",
          title: mangaTitle,
          lastChapterId: chapterId,
          lastChapterTitle: currentChapter?.title || "Chapter",
        })
      }
    } catch (err) {
      console.error("Error loading chapter:", err)
      setError("Failed to load chapter. The chapter may not be available.")
    } finally {
      setLoading(false)
    }
  }, [chapterId, mangaId, mangaTitle, provider, updateProgress, currentChapter?.title])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (readingMode !== "vertical") {
        if (e.key === "ArrowRight" || e.key === " ") {
          setCurrentPage((p) => Math.min(p + 1, pages.length - 1))
        } else if (e.key === "ArrowLeft") {
          setCurrentPage((p) => Math.max(p - 1, 0))
        }
      }
    },
    [readingMode, pages.length],
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  const getImageUrl = (page: MangaPage) => {
    if (!page.img) return "/placeholder.svg"

    // Use proxy for images that need special headers
    if (page.headerForImage) {
      return getProxiedImageUrl(page.img, page.headerForImage)
    }

    return page.img
  }

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index))
  }

  const handleRetryImage = (index: number) => {
    setImageErrors((prev) => {
      const newSet = new Set(prev)
      newSet.delete(index)
      return newSet
    })
    setRetryCount((c) => c + 1)
  }

  // Build navigation URL with provider info
  const buildChapterUrl = (chapter: MangaChapter) => {
    const params = new URLSearchParams({
      mangaId: mangaId,
      title: mangaTitle,
    })
    if (provider !== "mangadex") {
      params.set("provider", provider)
    }
    return `/manga/read/${encodeURIComponent(chapter.id)}?${params.toString()}`
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Loading chapter...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="neo-border neo-shadow bg-card p-8 text-center max-w-md">
          <AlertTriangle className="mx-auto h-12 w-12 text-destructive mb-4" />
          <p className="font-display text-xl text-destructive mb-2">Error Loading Chapter</p>
          <p className="text-muted-foreground mb-4">{error}</p>
          <div className="flex gap-2 justify-center">
            <Button
              onClick={fetchData}
              className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground"
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </Button>
            <Link href={mangaId ? `/manga/${mangaId}` : "/manga"}>
              <Button variant="outline" className="neo-border neo-hover neo-shadow-sm gap-2 bg-transparent">
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b-3 border-foreground bg-background">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <Link href={mangaId ? `/manga/${mangaId}` : "/manga"}>
              <Button variant="ghost" size="icon" className="neo-border h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="hidden sm:block">
              <p className="font-medium line-clamp-1">{mangaTitle}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{currentChapter?.title || "Chapter"}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {prevChapter && (
              <Link href={buildChapterUrl(prevChapter)}>
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Prev</span>
                </Button>
              </Link>
            )}

            {nextChapter && (
              <Link href={buildChapterUrl(nextChapter)}>
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="neo-border neo-hover h-8 w-8 bg-transparent">
                  <Settings className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="neo-border neo-shadow bg-popover">
                <DropdownMenuLabel>Reading Mode</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setReadingMode("vertical")}>
                  <Maximize2 className="mr-2 h-4 w-4" />
                  Vertical Scroll
                  {readingMode === "vertical" && " ✓"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setReadingMode("single")}>
                  <List className="mr-2 h-4 w-4" />
                  Single Page
                  {readingMode === "single" && " ✓"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Zoom</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setZoom((z) => Math.min(z + 25, 200))}>
                  <ZoomIn className="mr-2 h-4 w-4" />
                  Zoom In ({zoom}%)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setZoom((z) => Math.max(z - 25, 50))}>
                  <ZoomOut className="mr-2 h-4 w-4" />
                  Zoom Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/">
              <Button variant="outline" size="icon" className="neo-border neo-hover h-8 w-8 bg-transparent">
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Reader Content */}
      <div className="container mx-auto px-4 py-4">
        {readingMode === "vertical" ? (
          <div className="mx-auto flex flex-col items-center gap-1" style={{ maxWidth: `${zoom}%` }}>
            {pages.map((page, index) => (
              <div key={`${page.page || index}-${retryCount}`} className="relative w-full">
                {imageErrors.has(index) ? (
                  <div className="neo-border bg-muted flex flex-col items-center justify-center aspect-[2/3] w-full">
                    <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">Page {index + 1} failed</p>
                    <Button size="sm" variant="outline" onClick={() => handleRetryImage(index)} className="neo-border">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Retry
                    </Button>
                  </div>
                ) : (
                  <img
                    src={getImageUrl(page) || "/placeholder.svg"}
                    alt={`Page ${page.page || index + 1}`}
                    className="h-auto w-full"
                    loading={index < 3 ? "eager" : "lazy"}
                    onError={() => handleImageError(index)}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="relative mx-auto" style={{ maxWidth: `${zoom}%` }}>
              {imageErrors.has(currentPage) ? (
                <div className="neo-border bg-muted flex flex-col items-center justify-center aspect-[2/3] w-full min-h-[400px]">
                  <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">Page {currentPage + 1} failed</p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRetryImage(currentPage)}
                    className="neo-border"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Retry
                  </Button>
                </div>
              ) : (
                <img
                  key={`${currentPage}-${retryCount}`}
                  src={getImageUrl(pages[currentPage]) || "/placeholder.svg"}
                  alt={`Page ${currentPage + 1}`}
                  className="h-auto w-full"
                  onError={() => handleImageError(currentPage)}
                />
              )}
            </div>

            <div className="mt-4 flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
                disabled={currentPage === 0}
                className="neo-border neo-hover gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>

              <span className="neo-border bg-muted px-4 py-2 font-mono">
                {currentPage + 1} / {pages.length}
              </span>

              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.min(p + 1, pages.length - 1))}
                disabled={currentPage === pages.length - 1}
                className="neo-border neo-hover gap-2"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <footer className="sticky bottom-0 border-t-3 border-foreground bg-background">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {prevChapter ? (
            <Link href={buildChapterUrl(prevChapter)}>
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-secondary text-secondary-foreground">
                <ChevronLeft className="h-4 w-4" />
                Previous Chapter
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link href={buildChapterUrl(nextChapter)}>
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground">
                Next Chapter
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link href={mangaId ? `/manga/${mangaId}` : "/manga"}>
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground">
                Back to Manga
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </footer>
    </div>
  )
}
