"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store/app-store"
import type { Bookmark as BookmarkType } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ContentCardProps {
  id: string
  type: BookmarkType["type"]
  title: string
  image?: string
  href: string
  subtitle?: string
  badge?: string
  className?: string
}

export function ContentCard({ id, type, title, image, href, subtitle, badge, className }: ContentCardProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useAppStore()
  const bookmarked = isBookmarked(id, type)

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (bookmarked) {
      removeBookmark(id, type)
    } else {
      addBookmark({ id, type, title, image })
    }
  }

  return (
    <Link href={href} className={cn("group block", className)}>
      <div className="neo-border neo-hover neo-shadow relative overflow-hidden bg-card transition-all">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {image ? (
            <Image
              src={image || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-secondary">
              <span className="font-display text-2xl text-secondary-foreground/30">?</span>
            </div>
          )}

          {/* Badge */}
          {badge && (
            <div className="absolute left-2 top-2 neo-border neo-shadow-sm bg-primary px-2 py-0.5 text-xs font-bold uppercase text-primary-foreground">
              {badge}
            </div>
          )}

          {/* Bookmark Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className={cn(
              "absolute right-2 top-2 neo-border h-8 w-8",
              bookmarked ? "bg-primary text-primary-foreground" : "bg-background/80 text-foreground backdrop-blur-sm",
            )}
          >
            {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </Button>
        </div>

        {/* Content */}
        <div className="border-t-3 border-foreground p-3">
          <h3 className="line-clamp-2 font-semibold leading-tight text-card-foreground group-hover:text-primary">
            {title}
          </h3>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
    </Link>
  )
}
