import { fetcher } from "./client"
import type { NewsItem } from "@/lib/types"

export async function getAnimeNews(): Promise<NewsItem[]> {
  return fetcher("/news/ann/recent-feeds")
}
