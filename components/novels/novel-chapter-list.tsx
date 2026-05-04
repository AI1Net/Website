"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp, Calendar, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppStore } from "@/lib/store/app-store"
import type { NovelChapter } from "@/lib/types"
import { cn } from "@/lib/utils"

interface NovelChapterListProps {
  chapters: NovelChapter[]
  novelId: string
  novelTitle: string
}

export function NovelChapterList({ chapters, novelId, novelTitle }: NovelChapterListProps) {
  const [sortAsc, setSortAsc] = useState(false)
  const [search, setSearch] = useState("")
  const [showAll, setShowAll] = useState(false)

  const { getProgress } = useAppStore()
  const progress = getProgress(novelId, "novel")

  const filteredChapters = useMemo(() => {
    let filtered = [...chapters]

    if (search) {
      filtered = filtered.filter((ch) => ch.title.toLowerCase().includes(search.toLowerCase()))
    }

    if (sortAsc) {
      filtered.reverse()
    }

    return filtered
  }, [chapters, search, sortAsc])

  const displayedChapters = showAll ? filteredChapters : filteredChapters.slice(0, 50)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl">Chapters</h2>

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

      <div className="neo-border divide-y-2 divide-border bg-card">
        {displayedChapters.map((chapter) => {
          const isCurrentChapter = progress?.lastChapterId === chapter.id
          return (
            <Link
              key={chapter.id}
              href={`/novels/read/${encodeURIComponent(chapter.id)}?novelId=${encodeURIComponent(novelId)}&title=${encodeURIComponent(novelTitle)}`}
              className="group block"
            >
              <div
                className={cn(
                  "flex items-center justify-between p-4 transition-colors hover:bg-muted",
                  isCurrentChapter && "bg-primary/10",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "neo-border flex h-8 w-8 items-center justify-center",
                      isCurrentChapter ? "bg-primary text-primary-foreground" : "bg-secondary",
                    )}
                  >
                    <BookOpen className="h-3 w-3" />
                  </div>
                  <div>
                    <p
                      className={cn(
                        "font-medium line-clamp-1",
                        isCurrentChapter ? "text-primary" : "text-card-foreground",
                      )}
                    >
                      {chapter.title}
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
                  <span className="neo-border bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                    CONTINUE
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>

      {filteredChapters.length > 50 && !showAll && (
        <Button
          variant="outline"
          onClick={() => setShowAll(true)}
          className="neo-border neo-hover neo-shadow-sm w-full bg-transparent"
        >
          Show All {filteredChapters.length} Chapters
        </Button>
      )}

      {filteredChapters.length === 0 && (
        <div className="neo-border bg-muted p-8 text-center">
          <p className="text-muted-foreground">No chapters found</p>
        </div>
      )}
    </div>
  )
}
