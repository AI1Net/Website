"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Play, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppStore } from "@/lib/store/app-store"
import type { AnimeEpisode } from "@/lib/types"
import { cn } from "@/lib/utils"

interface EpisodeListProps {
  episodes: AnimeEpisode[]
  animeId: string
  animeTitle: string
}

export function EpisodeList({ episodes, animeId, animeTitle }: EpisodeListProps) {
  const [search, setSearch] = useState("")
  const [showAll, setShowAll] = useState(false)

  const { getProgress } = useAppStore()
  const progress = getProgress(animeId, "anime")

  const filteredEpisodes = useMemo(() => {
    if (!search) return episodes
    return episodes.filter((ep) => ep.number.toString().includes(search))
  }, [episodes, search])

  const displayedEpisodes = showAll ? filteredEpisodes : filteredEpisodes.slice(0, 50)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl">Episodes</h2>

        <div className="relative w-48">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search episode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="neo-border pl-9"
          />
        </div>
      </div>

      {/* Episode Grid */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
        {displayedEpisodes.map((episode) => {
          const isCurrentEpisode = progress?.lastEpisodeId === episode.id
          const isWatched = progress?.lastEpisodeNumber ? episode.number <= progress.lastEpisodeNumber : false

          return (
            <Link
              key={episode.id}
              href={`/anime/watch/${encodeURIComponent(episode.id)}?animeId=${encodeURIComponent(animeId)}&title=${encodeURIComponent(animeTitle)}&episode=${episode.number}`}
            >
              <div
                className={cn(
                  "neo-border neo-hover group relative flex aspect-square items-center justify-center transition-all",
                  isCurrentEpisode
                    ? "neo-shadow bg-primary text-primary-foreground"
                    : isWatched
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-card text-card-foreground hover:bg-muted",
                )}
              >
                <span className="font-mono text-sm font-bold">{episode.number}</span>

                {isCurrentEpisode && (
                  <div className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-accent" />
                )}

                <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-all group-hover:bg-foreground/10 group-hover:opacity-100">
                  <Play className="h-4 w-4" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {filteredEpisodes.length > 50 && !showAll && (
        <Button
          variant="outline"
          onClick={() => setShowAll(true)}
          className="neo-border neo-hover neo-shadow-sm w-full bg-transparent"
        >
          Show All {filteredEpisodes.length} Episodes
        </Button>
      )}

      {filteredEpisodes.length === 0 && (
        <div className="neo-border bg-muted p-8 text-center">
          <p className="text-muted-foreground">No episodes found</p>
        </div>
      )}
    </div>
  )
}
