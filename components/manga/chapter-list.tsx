"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp, Calendar, Play, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppStore } from "@/lib/store/app-store"
import type { MangaChapter } from "@/lib/types"
import type { MangaProvider } from "@/lib/api/manga"
import { cn } from "@/lib/utils"

interface ChapterListProps {
  chapters: MangaChapter[]
  mangaId: string
  mangaTitle: string
  provider?: MangaProvider
}

const CHAPTERS_PER_PAGE = 50

export function ChapterList({ chapters, mangaId, mangaTitle, provider = "mangadex" }: ChapterListProps) {
  const [sortAsc, setSortAsc] = useState(false)
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const { getProgress } = useAppStore()
  const progress = getProgress(mangaId, "manga")

  const filteredChapters = useMemo(() => {
    let filtered = [...chapters]

    if (search) {
      filtered = filtered.filter(
        (ch) => ch.title?.toLowerCase().includes(search.toLowerCase()) || ch.chapterNumber?.toString().includes(search),
      )
    }

    if (sortAsc) {
      filtered.reverse()
    }

    return filtered
  }, [chapters, search, sortAsc])

  // Pagination
  const totalPages = Math.ceil(filteredChapters.length / CHAPTERS_PER_PAGE)
  const startIndex = (currentPage - 1) * CHAPTERS_PER_PAGE
  const displayedChapters = filteredChapters.slice(startIndex, startIndex + CHAPTERS_PER_PAGE)

  // Reset to page 1 when search changes
  useMemo(() => {
    setCurrentPage(1)
  }, [search])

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

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl">
          Chapters <span className="text-muted-foreground text-base">({chapters.length} total)</span>
        </h2>

        <div className="flex gap-2">
          <Input
            placeholder="Search chapters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="neo-border w-48"
          />
          <Button
            variant="outline"
            onClick={() => setSortAsc(!sortAsc)}
            className="neo-border neo-hover neo-shadow-sm gap-2 bg-transparent"
          >
            {sortAsc ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {sortAsc ? "Oldest" : "Newest"}
          </Button>
        </div>
      </div>

      {/* Pagination Controls - Top */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(startIndex + CHAPTERS_PER_PAGE, filteredChapters.length)} of{" "}
            {filteredChapters.length}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="neo-border neo-hover"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="neo-border bg-muted px-3 py-1 text-sm">
              {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="neo-border neo-hover"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <div className="neo-border divide-y-2 divide-border bg-card">
        {displayedChapters.map((chapter) => {
          const isCurrentChapter = progress?.lastChapterId === chapter.id
          return (
            <Link key={chapter.id} href={buildChapterUrl(chapter)} className="group block">
              <div
                className={cn(
                  "flex items-center justify-between p-4 transition-colors hover:bg-muted",
                  isCurrentChapter && "bg-primary/10",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "neo-border flex h-8 w-8 items-center justify-center shrink-0",
                      isCurrentChapter ? "bg-primary text-primary-foreground" : "bg-secondary",
                    )}
                  >
                    <Play className="h-3 w-3" />
                  </div>
                  <div>
                    <p
                      className={cn(
                        "font-medium line-clamp-1",
                        isCurrentChapter ? "text-primary" : "text-card-foreground",
                      )}
                    >
                      {chapter.title || `Chapter ${chapter.chapterNumber || "?"}`}
                    </p>
                    {chapter.releaseDate && (
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {chapter.releaseDate}
                      </p>
                    )}
                  </div>
                </div>

                {isCurrentChapter && (
                  <span className="neo-border bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground shrink-0">
                    CONTINUE
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>

      {/* Pagination Controls - Bottom */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="neo-border neo-hover"
          >
            First
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="neo-border neo-hover"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <span className="neo-border bg-muted px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="neo-border neo-hover"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="neo-border neo-hover"
          >
            Last
          </Button>
        </div>
      )}

      {filteredChapters.length === 0 && (
        <div className="neo-border bg-muted p-8 text-center">
          <p className="text-muted-foreground">No chapters found</p>
        </div>
      )}
    </div>
  )
}
