"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { FileText, Bookmark, BookmarkCheck, User, Tag, Clock, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { NovelChapterList } from "@/components/novels/novel-chapter-list"
import { getNovelInfo } from "@/lib/api/novels"
import { useAppStore } from "@/lib/store/app-store"
import type { NovelInfo } from "@/lib/types"

interface NovelDetailsProps {
  novelId: string
}

export function NovelDetails({ novelId }: NovelDetailsProps) {
  const [novel, setNovel] = useState<NovelInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { isBookmarked, addBookmark, removeBookmark, getProgress } = useAppStore()
  const bookmarked = isBookmarked(novelId, "novel")
  const progress = getProgress(novelId, "novel")

  useEffect(() => {
    async function fetchNovel() {
      setLoading(true)
      setError(null)
      try {
        const data = await getNovelInfo(novelId)
        setNovel(data)
      } catch (err) {
        setError("Failed to load novel details")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchNovel()
  }, [novelId])

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(novelId, "novel")
    } else {
      addBookmark({
        id: novelId,
        type: "novel",
        title: novel?.title || "",
        image: novel?.cover,
      })
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !novel) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="neo-border neo-shadow bg-destructive/10 p-8 text-center">
          <p className="font-display text-xl text-destructive">{error || "Novel not found"}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Cover Image */}
        <div className="shrink-0">
          <div className="neo-border neo-shadow relative mx-auto aspect-[3/4] w-64 overflow-hidden bg-muted lg:w-80">
            {novel.cover ? (
              <Image src={novel.cover || "/placeholder.svg"} alt={novel.title} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center">
                <FileText className="h-16 w-16 text-muted-foreground" />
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
              {novel.title}
            </h1>
            {novel.author && (
              <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                {novel.author}
              </p>
            )}
          </div>

          {/* Genres */}
          {novel.genres && novel.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {novel.genres.map((genre) => (
                <Badge key={genre} variant="secondary" className="neo-border bg-secondary">
                  <Tag className="mr-1 h-3 w-3" />
                  {genre}
                </Badge>
              ))}
            </div>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm">
            {novel.chapters && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <FileText className="h-4 w-4 text-primary" />
                <span>{novel.chapters.length} Chapters</span>
              </div>
            )}
            {novel.status && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <Clock className="h-4 w-4 text-accent" />
                <span>{novel.status}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {novel.description && (
            <div className="neo-border bg-card p-4">
              <h2 className="mb-2 font-display text-lg">Synopsis</h2>
              <p className="whitespace-pre-line text-muted-foreground">{novel.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Chapters */}
      {novel.chapters && novel.chapters.length > 0 && (
        <div className="mt-12">
          <NovelChapterList chapters={novel.chapters} novelId={novelId} novelTitle={novel.title} />
        </div>
      )}
    </div>
  )
}
