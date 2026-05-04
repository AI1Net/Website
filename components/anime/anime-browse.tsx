"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Search, Loader2, TrendingUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ContentCard } from "@/components/shared/content-card"
import { ContentGrid } from "@/components/shared/content-grid"
import { GridSkeleton } from "@/components/shared/loading-skeleton"
import { searchAnime, getRecentAnime, getTopAiring } from "@/lib/api/anime"
import { useAppStore } from "@/lib/store/app-store"
import type { AnimeSearchResult } from "@/lib/types"

interface AnimeBrowseProps {
  initialQuery: string
}

export function AnimeBrowse({ initialQuery }: AnimeBrowseProps) {
  const router = useRouter()
  const { addSearchHistory } = useAppStore()

  const [query, setQuery] = useState(initialQuery)
  const [searchResults, setSearchResults] = useState<AnimeSearchResult[]>([])
  const [recentResults, setRecentResults] = useState<AnimeSearchResult[]>([])
  const [topAiring, setTopAiring] = useState<AnimeSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [searched, setSearched] = useState(false)
  const [activeTab, setActiveTab] = useState(initialQuery ? "search" : "recent")

  // Fetch initial data
  useEffect(() => {
    async function fetchInitialData() {
      setInitialLoading(true)
      try {
        const [recent, top] = await Promise.all([
          getRecentAnime().catch(() => ({ results: [] })),
          getTopAiring().catch(() => ({ results: [] })),
        ])
        setRecentResults(recent.results || [])
        setTopAiring(top.results || [])
      } catch (error) {
        console.error("Failed to fetch initial data:", error)
      } finally {
        setInitialLoading(false)
      }
    }
    fetchInitialData()
  }, [])

  const performSearch = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setSearchResults([])
        setSearched(false)
        return
      }

      setLoading(true)
      setSearched(true)
      setActiveTab("search")
      try {
        const data = await searchAnime(searchQuery)
        setSearchResults(data.results || [])
        addSearchHistory(searchQuery)
      } catch (error) {
        console.error("Search failed:", error)
        setSearchResults([])
      } finally {
        setLoading(false)
      }
    },
    [addSearchHistory],
  )

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery)
    }
  }, [initialQuery, performSearch])

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/anime?q=${encodeURIComponent(query.trim())}`)
      performSearch(query.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl uppercase tracking-tight md:text-4xl">Browse Anime</h1>
        <p className="mt-2 text-muted-foreground">Search and watch your favorite anime series</p>
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <Input
          placeholder="Search for anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="neo-border flex-1"
        />
        <Button
          onClick={handleSearch}
          disabled={loading}
          className="neo-border neo-hover neo-shadow-sm gap-2 bg-primary text-primary-foreground"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Search
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="neo-border mb-6 inline-flex bg-muted p-1">
          {searched && (
            <TabsTrigger
              value="search"
              className="neo-hover px-6 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Search Results
            </TabsTrigger>
          )}
          <TabsTrigger
            value="recent"
            className="neo-hover px-6 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Recent
          </TabsTrigger>
          <TabsTrigger
            value="top"
            className="neo-hover px-6 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <TrendingUp className="mr-1 h-4 w-4" />
            Top Airing
          </TabsTrigger>
        </TabsList>

        {/* Search Results */}
        {searched && (
          <TabsContent value="search">
            {loading ? (
              <GridSkeleton count={12} />
            ) : searchResults.length > 0 ? (
              <>
                <p className="mb-4 text-sm text-muted-foreground">Found {searchResults.length} results</p>
                <ContentGrid>
                  {searchResults.map((anime) => (
                    <ContentCard
                      key={anime.id}
                      id={anime.id}
                      type="anime"
                      title={anime.title}
                      image={anime.image}
                      href={`/anime/${encodeURIComponent(anime.id)}`}
                      badge={anime.subOrDub || "Anime"}
                      subtitle={anime.releaseDate}
                    />
                  ))}
                </ContentGrid>
              </>
            ) : (
              <div className="neo-border neo-shadow bg-muted p-12 text-center">
                <p className="font-display text-xl text-muted-foreground">No anime found</p>
                <p className="mt-2 text-sm text-muted-foreground">Try a different search term</p>
              </div>
            )}
          </TabsContent>
        )}

        {/* Recent Episodes */}
        <TabsContent value="recent">
          {initialLoading ? (
            <GridSkeleton count={12} />
          ) : recentResults.length > 0 ? (
            <ContentGrid>
              {recentResults.map((anime) => (
                <ContentCard
                  key={anime.id}
                  id={anime.id}
                  type="anime"
                  title={anime.title}
                  image={anime.image}
                  href={`/anime/${encodeURIComponent(anime.id)}`}
                  badge="Recent"
                />
              ))}
            </ContentGrid>
          ) : (
            <div className="neo-border neo-shadow bg-muted p-12 text-center">
              <p className="text-muted-foreground">No recent episodes available</p>
            </div>
          )}
        </TabsContent>

        {/* Top Airing */}
        <TabsContent value="top">
          {initialLoading ? (
            <GridSkeleton count={12} />
          ) : topAiring.length > 0 ? (
            <ContentGrid>
              {topAiring.map((anime) => (
                <ContentCard
                  key={anime.id}
                  id={anime.id}
                  type="anime"
                  title={anime.title}
                  image={anime.image}
                  href={`/anime/${encodeURIComponent(anime.id)}`}
                  badge="Airing"
                />
              ))}
            </ContentGrid>
          ) : (
            <div className="neo-border neo-shadow bg-muted p-12 text-center">
              <p className="text-muted-foreground">No top airing anime available</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
