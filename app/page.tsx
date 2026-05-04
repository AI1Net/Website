import { Suspense } from "react"
import { HeroSection } from "@/components/home/hero-section"
import { TrendingSection } from "@/components/home/trending-section"
import { HowItWorksSection } from "@/components/home/how-it-works-section"
import { FeaturesSection } from "@/components/home/features-section"
import { GridSkeleton } from "@/components/shared/loading-skeleton"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <section className="container mx-auto px-4 py-12">
        <Suspense fallback={<GridSkeleton count={6} />}>
          <TrendingSection />
        </Suspense>
      </section>

      <FeaturesSection />

      <section className="container mx-auto px-4 py-12">
        <Suspense fallback={<GridSkeleton count={4} />}>
          <HowItWorksSection />
        </Suspense>
      </section>
    </div>
  )
}