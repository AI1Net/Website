"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Home, Settings, Sun, Moon, Loader2, ArrowLeft, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getNovelChapter, getNovelInfo } from "@/lib/api/novels"
import { useAppStore } from "@/lib/store/app-store"
import type { NovelContent, NovelChapter } from "@/lib/types"
import { cn } from "@/lib/utils"

interface NovelReaderProps {
  chapterId: string
  novelId: string
  novelTitle: string
}

export function NovelReader({ chapterId, novelId, novelTitle }: NovelReaderProps) {
  const [content, setContent] = useState<NovelContent | null>(null)
  const [chapters, setChapters] = useState<NovelChapter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [fontSize, setFontSize] = useState(18)
  const [lineHeight, setLineHeight] = useState(1.8)
  const [darkReader, setDarkReader] = useState(false)

  const { updateProgress } = useAppStore()

  // Find current chapter index and adjacent chapters
  const currentChapterIndex = chapters.findIndex((ch) => ch.id === chapterId)
  const prevChapter = chapters[currentChapterIndex + 1]
  const nextChapter = chapters[currentChapterIndex - 1]

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [chapterData, novelData] = await Promise.all([
        getNovelChapter(chapterId),
        novelId ? getNovelInfo(novelId).catch(() => null) : null,
      ])
      setContent(chapterData)
      if (novelData?.chapters) {
        setChapters(novelData.chapters)
      }

      // Update progress
      if (novelId && chapterData) {
        updateProgress({
          id: novelId,
          type: "novel",
          title: novelTitle,
          lastChapterId: chapterId,
          lastChapterTitle: chapterData.chapterTitle || "Chapter",
        })
      }
    } catch (err) {
      setError("Failed to load chapter")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [chapterId, novelId, novelTitle, updateProgress])

  useEffect(() => {
    fetchData()
  }, [fetchData])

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

  if (error || !content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="neo-border neo-shadow bg-card p-8 text-center">
          <p className="font-display text-xl text-destructive">{error || "Chapter not found"}</p>
          <Link href={novelId ? `/novels/${novelId}` : "/novels"}>
            <Button className="neo-border neo-hover neo-shadow-sm mt-4 gap-2 bg-primary text-primary-foreground">
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen", darkReader ? "bg-[#1a1a1a]" : "bg-background")}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b-3 border-foreground bg-background">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <Link href={novelId ? `/novels/${encodeURIComponent(novelId)}` : "/novels"}>
              <Button variant="ghost" size="icon" className="neo-border h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="hidden sm:block">
              <p className="font-medium line-clamp-1">{novelTitle}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{content.chapterTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Chapter Navigation */}
            {prevChapter && (
              <Link
                href={`/novels/read/${encodeURIComponent(prevChapter.id)}?novelId=${encodeURIComponent(novelId)}&title=${encodeURIComponent(novelTitle)}`}
              >
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Prev</span>
                </Button>
              </Link>
            )}

            {nextChapter && (
              <Link
                href={`/novels/read/${encodeURIComponent(nextChapter.id)}?novelId=${encodeURIComponent(novelId)}&title=${encodeURIComponent(novelTitle)}`}
              >
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            )}

            {/* Settings */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="neo-border neo-hover h-8 w-8 bg-transparent">
                  <Settings className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="neo-border neo-shadow w-64 bg-popover p-4">
                <DropdownMenuLabel>Reading Settings</DropdownMenuLabel>
                <DropdownMenuSeparator />

                {/* Font Size */}
                <div className="space-y-2 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Font Size</span>
                    <span className="text-sm text-muted-foreground">{fontSize}px</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => setFontSize((s) => Math.max(12, s - 2))}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <Slider
                      value={[fontSize]}
                      min={12}
                      max={28}
                      step={2}
                      onValueChange={([v]) => setFontSize(v)}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => setFontSize((s) => Math.min(28, s + 2))}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Line Height */}
                <div className="space-y-2 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Line Height</span>
                    <span className="text-sm text-muted-foreground">{lineHeight}</span>
                  </div>
                  <Slider
                    value={[lineHeight * 10]}
                    min={14}
                    max={26}
                    step={2}
                    onValueChange={([v]) => setLineHeight(v / 10)}
                  />
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => setDarkReader(!darkReader)}>
                  {darkReader ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                  {darkReader ? "Light Reader" : "Dark Reader"}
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
      <article className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          {/* Chapter Title */}
          <h1
            className={cn(
              "mb-8 text-center font-display text-2xl md:text-3xl",
              darkReader ? "text-gray-100" : "text-foreground",
            )}
          >
            {content.chapterTitle}
          </h1>

          {/* Content */}
          <div
            className={cn("whitespace-pre-wrap", darkReader ? "text-gray-300" : "text-foreground")}
            style={{ fontSize: `${fontSize}px`, lineHeight: lineHeight }}
            dangerouslySetInnerHTML={{
              __html: content.content
                .replace(/<br\s*\/?>/gi, "\n")
                .replace(/<\/p>/gi, "\n\n")
                .replace(/<[^>]+>/g, ""),
            }}
          />
        </div>
      </article>

      {/* Footer Navigation */}
      <footer className="sticky bottom-0 border-t-3 border-foreground bg-background">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {prevChapter ? (
            <Link
              href={`/novels/read/${encodeURIComponent(prevChapter.id)}?novelId=${encodeURIComponent(novelId)}&title=${encodeURIComponent(novelTitle)}`}
            >
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-secondary text-secondary-foreground">
                <ChevronLeft className="h-4 w-4" />
                Previous Chapter
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link
              href={`/novels/read/${encodeURIComponent(nextChapter.id)}?novelId=${encodeURIComponent(novelId)}&title=${encodeURIComponent(novelTitle)}`}
            >
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground">
                Next Chapter
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link href={novelId ? `/novels/${encodeURIComponent(novelId)}` : "/novels"}>
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground">
                Back to Novel
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </footer>
    </div>
  )
}
