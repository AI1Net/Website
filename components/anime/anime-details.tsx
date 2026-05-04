"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Play, Bookmark, BookmarkCheck, Tag, Clock, Tv, Info, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EpisodeList } from "@/components/anime/episode-list"
import { getAnimeInfo } from "@/lib/api/anime"
import { useAppStore } from "@/lib/store/app-store"
import type { AnimeInfo } from "@/lib/types"

interface AnimeDetailsProps {
  animeId: string
}

export function AnimeDetails({ animeId }: AnimeDetailsProps) {
  const [anime, setAnime] = useState<AnimeInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { isBookmarked, addBookmark, removeBookmark, getProgress } = useAppStore()
  const bookmarked = isBookmarked(animeId, "anime")
  const progress = getProgress(animeId, "anime")

  useEffect(() => {
    async function fetchAnime() {
      setLoading(true)
      setError(null)
      try {
        const data = await getAnimeInfo(animeId)
        setAnime(data)
      } catch (err) {
        setError("Failed to load anime details")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchAnime()
  }, [animeId])

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(animeId, "anime")
    } else {
      addBookmark({
        id: animeId,
        type: "anime",
        title: anime?.title || "",
        image: anime?.image,
      })
    }
  }

  // Get first episode or continue episode
  const firstEpisode = anime?.episodes?.[0]
  const continueEpisode = progress?.lastEpisodeId
    ? anime?.episodes?.find((ep) => ep.id === progress.lastEpisodeId)
    : null

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !anime) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="neo-border neo-shadow bg-destructive/10 p-8 text-center">
          <p className="font-display text-xl text-destructive">{error || "Anime not found"}</p>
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
            {anime.image ? (
              <Image src={anime.image || "/placeholder.svg"} alt={anime.title} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Tv className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-col gap-2">
            {(continueEpisode || firstEpisode) && (
              <Link
                href={`/anime/watch/${encodeURIComponent((continueEpisode || firstEpisode)!.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(anime.title)}&episode=${(continueEpisode || firstEpisode)!.number}`}
              >
                <Button className="neo-border neo-hover neo-shadow w-full gap-2 bg-primary text-primary-foreground">
                  <Play className="h-4 w-4" />
                  {continueEpisode ? `Continue Ep. ${continueEpisode.number}` : "Watch Now"}
                </Button>
              </Link>
            )}

            <Button
              onClick={handleBookmark}
              variant={bookmarked ? "default" : "outline"}
              className="neo-border neo-hover neo-shadow-sm gap-2"
            >
              {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </Button>
          </div>

          {/* Progress indicator */}
          {progress && (
            <div className="neo-border mt-4 bg-secondary p-3">
              <p className="text-sm font-medium">Continue Watching</p>
              <p className="text-xs text-muted-foreground">Episode {progress.lastEpisodeNumber}</p>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="font-display text-2xl uppercase tracking-tight md:text-3xl lg:text-4xl text-balance">
              {anime.title}
            </h1>
            {anime.otherName && <p className="mt-2 text-muted-foreground">{anime.otherName}</p>}
          </div>

          {/* Genres */}
          {anime.genres && anime.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {anime.genres.map((genre) => (
                <Badge key={genre} variant="secondary" className="neo-border bg-secondary">
                  <Tag className="mr-1 h-3 w-3" />
                  {genre}
                </Badge>
              ))}
            </div>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm">
            {anime.totalEpisodes && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <Tv className="h-4 w-4 text-primary" />
                <span>{anime.totalEpisodes} Episodes</span>
              </div>
            )}
            {anime.status && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <Clock className="h-4 w-4 text-accent" />
                <span>{anime.status}</span>
              </div>
            )}
            {anime.type && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <Info className="h-4 w-4 text-secondary-foreground" />
                <span>{anime.type}</span>
              </div>
            )}
            {anime.releaseDate && (
              <div className="neo-border neo-shadow-sm flex items-center gap-2 bg-muted px-3 py-2">
                <span>{anime.releaseDate}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {anime.description && (
            <div className="neo-border bg-card p-4">
              <h2 className="mb-2 font-display text-lg">Synopsis</h2>
              <p className="whitespace-pre-line text-muted-foreground">{anime.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Episodes */}
      {anime.episodes && anime.episodes.length > 0 && (
        <div className="mt-12">
          <EpisodeList episodes={anime.episodes} animeId={animeId} animeTitle={anime.title} />
        </div>
      )}
    </div>
  )
}
