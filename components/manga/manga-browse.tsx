"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ContentCard } from "@/components/shared/content-card"
import { ContentGrid } from "@/components/shared/content-grid"
import { GridSkeleton } from "@/components/shared/loading-skeleton"
import { searchManga } from "@/lib/api/manga"
import { useAppStore } from "@/lib/store/app-store"
import type { MangaSearchResult } from "@/lib/types"

interface MangaBrowseProps {
  initialQuery: string
  initialPage: number
}

export function MangaBrowse({ initialQuery, initialPage }: MangaBrowseProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { addSearchHistory } = useAppStore()

  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<MangaSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [hasNextPage, setHasNextPage] = useState(false)
  const [searched, setSearched] = useState(false)

  const performSearch = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([])
        setSearched(false)
        return
      }

      setLoading(true)
      setSearched(true)
      try {
        const data = await searchManga(searchQuery)
        setResults(data.results || [])
        setHasNextPage(data.hasNextPage || false)
        addSearchHistory(searchQuery)
      } catch (error) {
        console.error("Search failed:", error)
        setResults([])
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
      router.push(`/manga?q=${encodeURIComponent(query.trim())}`)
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
        <h1 className="font-display text-3xl uppercase tracking-tight md:text-4xl">Browse Manga</h1>
        <p className="mt-2 text-muted-foreground">Search and discover manga from thousands of titles</p>
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <Input
          placeholder="Search for manga..."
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

      {/* Results */}
      {loading ? (
        <GridSkeleton count={12} />
      ) : results.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">Found {results.length} results</p>
          <ContentGrid>
            {results.map((manga) => (
              <ContentCard
                key={manga.id}
                id={manga.id}
                type="manga"
                title={manga.title}
                image={manga.image}
                href={`/manga/${manga.id}`}
                badge="Manga"
              />
            ))}
          </ContentGrid>
        </>
      ) : searched ? (
        <div className="neo-border neo-shadow bg-muted p-12 text-center">
          <p className="font-display text-xl text-muted-foreground">No manga found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a different search term</p>
        </div>
      ) : (
        <div className="neo-border neo-shadow bg-muted p-12 text-center">
          <p className="font-display text-xl text-muted-foreground">Start searching</p>
          <p className="mt-2 text-sm text-muted-foreground">Enter a manga title to find what you&apos;re looking for</p>
        </div>
      )}
    </div>
  )
}
