"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Home, ArrowLeft, Loader2, Monitor, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAnimeStreamingLinks, getAnimeInfo } from "@/lib/api/anime"
import { useAppStore } from "@/lib/store/app-store"
import type { AnimeStreamingLinks, AnimeEpisode, AnimeSource } from "@/lib/types"

interface AnimePlayerProps {
  episodeId: string
  animeId: string
  animeTitle: string
  episodeNumber: number
}

export function AnimePlayer({ episodeId, animeId, animeTitle, episodeNumber }: AnimePlayerProps) {
  const [streamData, setStreamData] = useState<AnimeStreamingLinks | null>(null)
  const [episodes, setEpisodes] = useState<AnimeEpisode[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedSource, setSelectedSource] = useState<AnimeSource | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { updateProgress } = useAppStore()

  // Find adjacent episodes
  const currentIndex = episodes.findIndex((ep) => ep.id === episodeId)
  const prevEpisode = episodes[currentIndex - 1]
  const nextEpisode = episodes[currentIndex + 1]

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [links, animeData] = await Promise.all([
        getAnimeStreamingLinks(episodeId),
        animeId ? getAnimeInfo(animeId).catch(() => null) : null,
      ])

      setStreamData(links)
      if (links?.sources?.length > 0) {
        // Prefer 1080p, then 720p, then any
        const preferred =
          links.sources.find((s) => s.quality === "1080p") ||
          links.sources.find((s) => s.quality === "720p") ||
          links.sources[0]
        setSelectedSource(preferred)
      }

      if (animeData?.episodes) {
        setEpisodes(animeData.episodes)
      }

      // Update progress
      if (animeId) {
        updateProgress({
          id: animeId,
          type: "anime",
          title: animeTitle,
          lastEpisodeId: episodeId,
          lastEpisodeNumber: episodeNumber,
        })
      }
    } catch (err) {
      setError("Failed to load video")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [episodeId, animeId, animeTitle, episodeNumber, updateProgress])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Loading video...</p>
        </div>
      </div>
    )
  }

  if (error || !streamData || !selectedSource) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
        <div className="neo-border neo-shadow bg-card p-8 text-center">
          <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
          <p className="mt-4 font-display text-xl">{error || "No video sources found"}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            The video might not be available or the source is broken.
          </p>
          <div className="mt-6 flex gap-2 justify-center">
            <Link href={animeId ? `/anime/${encodeURIComponent(animeId)}` : "/anime"}>
              <Button className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground">
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </Button>
            </Link>
            {streamData?.download && (
              <a href={streamData.download} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="neo-border neo-hover neo-shadow-sm gap-2 bg-transparent">
                  Try Download
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Video Player */}
      <div className="relative w-full bg-black">
        <div className="mx-auto aspect-video max-w-7xl">
          {selectedSource.isM3U8 ? (
            // For HLS streams, use iframe with external player
            <iframe
              src={`https://player.cloudinary.com/embed/?cloud_name=demo&public_id=${encodeURIComponent(selectedSource.url)}&source[sourceTypes][0]=hls&source[poster]=/placeholder.svg`}
              className="h-full w-full"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video ref={videoRef} src={selectedSource.url} className="h-full w-full" controls autoPlay playsInline>
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="border-b-3 border-foreground bg-background">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href={animeId ? `/anime/${encodeURIComponent(animeId)}` : "/anime"}>
              <Button variant="ghost" size="icon" className="neo-border h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <p className="font-medium line-clamp-1">{animeTitle}</p>
              <p className="text-sm text-muted-foreground">Episode {episodeNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quality Selector */}
            {streamData.sources.length > 1 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="neo-border neo-hover gap-2 bg-transparent">
                    <Monitor className="h-4 w-4" />
                    {selectedSource.quality}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="neo-border neo-shadow bg-popover">
                  <DropdownMenuLabel>Quality</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {streamData.sources.map((source, index) => (
                    <DropdownMenuItem
                      key={index}
                      onClick={() => setSelectedSource(source)}
                      className={source.url === selectedSource.url ? "bg-primary/10" : ""}
                    >
                      {source.quality}
                      {source.url === selectedSource.url && " *"}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Episode Navigation */}
            {prevEpisode && (
              <Link
                href={`/anime/watch/${encodeURIComponent(prevEpisode.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(animeTitle)}&episode=${prevEpisode.number}`}
              >
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Prev</span>
                </Button>
              </Link>
            )}

            {nextEpisode && (
              <Link
                href={`/anime/watch/${encodeURIComponent(nextEpisode.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(animeTitle)}&episode=${nextEpisode.number}`}
              >
                <Button variant="outline" size="sm" className="neo-border neo-hover gap-1 bg-transparent">
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            )}

            <Link href="/">
              <Button variant="outline" size="icon" className="neo-border neo-hover h-8 w-8 bg-transparent">
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Episode Info & Navigation */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Current Episode Info */}
          <div className="flex-1">
            <h1 className="font-display text-2xl">
              {animeTitle} - Episode {episodeNumber}
            </h1>

            {/* Quick Episode Navigation */}
            {episodes.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-3 font-display text-lg">All Episodes</h2>
                <div className="neo-border grid max-h-96 grid-cols-6 gap-1 overflow-y-auto bg-card p-2 sm:grid-cols-8 md:grid-cols-10">
                  {episodes.map((ep) => (
                    <Link
                      key={ep.id}
                      href={`/anime/watch/${encodeURIComponent(ep.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(animeTitle)}&episode=${ep.number}`}
                    >
                      <div
                        className={`neo-border flex aspect-square items-center justify-center text-sm font-mono transition-colors ${
                          ep.id === episodeId
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-secondary text-muted-foreground hover:text-secondary-foreground"
                        }`}
                      >
                        {ep.number}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Next Episode Preview */}
          {nextEpisode && (
            <div className="w-full lg:w-80">
              <h2 className="mb-3 font-display text-lg">Up Next</h2>
              <Link
                href={`/anime/watch/${encodeURIComponent(nextEpisode.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(animeTitle)}&episode=${nextEpisode.number}`}
              >
                <div className="neo-border neo-hover neo-shadow group bg-card p-4 transition-all">
                  <p className="font-medium group-hover:text-primary">Episode {nextEpisode.number}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Click to watch next</p>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
