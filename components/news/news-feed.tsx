"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Calendar, ExternalLink, Tag, Loader2, RefreshCw, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getAnimeNews } from "@/lib/api/news"
import type { NewsItem } from "@/lib/types"

export function NewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNews = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getAnimeNews()
      setNews(data || [])
    } catch (err) {
      setError("Failed to load news")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="neo-border neo-shadow bg-destructive/10 p-8 text-center">
        <p className="font-display text-xl text-destructive">{error}</p>
        <Button
          onClick={fetchNews}
          className="neo-border neo-hover neo-shadow-sm mt-4 gap-2 bg-primary text-primary-foreground"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      </div>
    )
  }

  if (news.length === 0) {
    return (
      <div className="neo-border neo-shadow bg-muted p-12 text-center">
        <Newspaper className="mx-auto h-12 w-12 text-muted-foreground" />
        <p className="mt-4 font-display text-xl text-muted-foreground">No news available</p>
        <p className="mt-2 text-sm text-muted-foreground">Check back later for updates</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Refresh Button */}
      <div className="flex justify-end">
        <Button
          onClick={fetchNews}
          variant="outline"
          className="neo-border neo-hover neo-shadow-sm gap-2 bg-transparent"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* News Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {news.map((item, index) => (
          <NewsCard key={item.id || index} item={item} featured={index === 0} />
        ))}
      </div>
    </div>
  )
}

function NewsCard({ item, featured }: { item: NewsItem; featured?: boolean }) {
  return (
    <Link
      href={item.url || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${featured ? "lg:col-span-2" : ""}`}
    >
      <article className="neo-border neo-hover neo-shadow h-full bg-card transition-all">
        <div className={`flex ${featured ? "flex-col md:flex-row" : "flex-col"}`}>
          {/* Thumbnail */}
          {item.thumbnail && (
            <div
              className={`relative overflow-hidden bg-muted ${featured ? "aspect-video md:aspect-auto md:w-1/2" : "aspect-video"}`}
            >
              <Image
                src={item.thumbnail || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className={`flex flex-1 flex-col p-6 ${featured && item.thumbnail ? "md:w-1/2" : ""}`}>
            <div className="flex items-start justify-between gap-2">
              <h2
                className={`font-display leading-tight text-card-foreground group-hover:text-primary ${featured ? "text-xl md:text-2xl" : "text-lg"}`}
              >
                {item.title}
              </h2>
              <ExternalLink className="h-5 w-5 shrink-0 text-muted-foreground" />
            </div>

            {/* Date */}
            {item.uploadedAt && (
              <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {item.uploadedAt}
              </div>
            )}

            {/* Preview */}
            {item.preview?.intro && (
              <p className={`mt-4 flex-1 text-muted-foreground ${featured ? "line-clamp-4" : "line-clamp-3"}`}>
                {item.preview.intro}
              </p>
            )}

            {/* Topics */}
            {item.topics && item.topics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.topics.slice(0, featured ? 5 : 3).map((topic) => (
                  <span
                    key={topic}
                    className="neo-border flex items-center gap-1 bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    <Tag className="h-3 w-3" />
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}
