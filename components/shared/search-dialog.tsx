"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, Book, FileText, Tv } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAppStore } from "@/lib/store/app-store"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type SearchType = "manga" | "novels" | "anime"

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [type, setType] = useState<SearchType>("manga")
  const { searchHistory, addSearchHistory } = useAppStore()

  const handleSearch = () => {
    if (!query.trim()) return
    addSearchHistory(query.trim())
    onOpenChange(false)
    router.push(`/${type}?q=${encodeURIComponent(query.trim())}`)
    setQuery("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  const handleHistoryClick = (q: string) => {
    setQuery(q)
  }

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="neo-border neo-shadow-lg max-w-lg bg-background p-0">
        <DialogHeader className="border-b-3 border-foreground p-4">
          <DialogTitle className="font-display text-xl">SEARCH</DialogTitle>
        </DialogHeader>

        <div className="p-4">
          <Tabs value={type} onValueChange={(v) => setType(v as SearchType)}>
            <TabsList className="neo-border mb-4 grid w-full grid-cols-3 bg-muted p-1">
              <TabsTrigger
                value="manga"
                className="neo-hover gap-2 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Book className="h-4 w-4" />
                Manga
              </TabsTrigger>
              <TabsTrigger
                value="novels"
                className="neo-hover gap-2 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <FileText className="h-4 w-4" />
                Novels
              </TabsTrigger>
              <TabsTrigger
                value="anime"
                className="neo-hover gap-2 data-[state=active]:neo-shadow-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Tv className="h-4 w-4" />
                Anime
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-2">
            <Input
              placeholder={`Search ${type}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="neo-border flex-1"
            />
            <Button
              onClick={handleSearch}
              className="neo-border neo-hover neo-shadow-sm bg-primary text-primary-foreground"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {searchHistory.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium text-muted-foreground">Recent Searches</p>
              <div className="flex flex-wrap gap-2">
                {searchHistory.slice(0, 5).map((q) => (
                  <button
                    key={q}
                    onClick={() => handleHistoryClick(q)}
                    className="neo-border neo-hover neo-shadow-sm bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Press <kbd className="neo-border bg-muted px-1.5 py-0.5 text-xs">Ctrl</kbd> +{" "}
            <kbd className="neo-border bg-muted px-1.5 py-0.5 text-xs">K</kbd> to open search
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
