import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Bookmark, ReadingProgress } from "@/lib/types"

interface AppState {
  // Bookmarks
  bookmarks: Bookmark[]
  addBookmark: (bookmark: Omit<Bookmark, "addedAt">) => void
  removeBookmark: (id: string, type: Bookmark["type"]) => void
  isBookmarked: (id: string, type: Bookmark["type"]) => boolean

  // Reading/Watching Progress
  progress: ReadingProgress[]
  updateProgress: (progress: Omit<ReadingProgress, "updatedAt">) => void
  getProgress: (id: string, type: ReadingProgress["type"]) => ReadingProgress | undefined
  clearProgress: (id: string, type: ReadingProgress["type"]) => void

  // Search History
  searchHistory: string[]
  addSearchHistory: (query: string) => void
  clearSearchHistory: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Bookmarks
      bookmarks: [],

      addBookmark: (bookmark) => {
        const exists = get().bookmarks.some((b) => b.id === bookmark.id && b.type === bookmark.type)
        if (!exists) {
          set((state) => ({
            bookmarks: [...state.bookmarks, { ...bookmark, addedAt: Date.now() }],
          }))
        }
      },

      removeBookmark: (id, type) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => !(b.id === id && b.type === type)),
        }))
      },

      isBookmarked: (id, type) => {
        return get().bookmarks.some((b) => b.id === id && b.type === type)
      },

      // Progress
      progress: [],

      updateProgress: (newProgress) => {
        set((state) => {
          const existing = state.progress.findIndex((p) => p.id === newProgress.id && p.type === newProgress.type)
          const updated = { ...newProgress, updatedAt: Date.now() }

          if (existing >= 0) {
            const newProgressList = [...state.progress]
            newProgressList[existing] = updated
            return { progress: newProgressList }
          }
          return { progress: [...state.progress, updated] }
        })
      },

      getProgress: (id, type) => {
        return get().progress.find((p) => p.id === id && p.type === type)
      },

      clearProgress: (id, type) => {
        set((state) => ({
          progress: state.progress.filter((p) => !(p.id === id && p.type === type)),
        }))
      },

      // Search History
      searchHistory: [],

      addSearchHistory: (query) => {
        set((state) => {
          const filtered = state.searchHistory.filter((q) => q !== query)
          return { searchHistory: [query, ...filtered].slice(0, 10) }
        })
      },

      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: "otakuverse-storage",
    },
  ),
)
