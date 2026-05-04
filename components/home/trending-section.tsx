"use client"

import { SectionHeader } from "@/components/shared/section-header"

export function TrendingSection() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="🌐 WHAT IS AI1NET"
        description="One Layer. All AI."
      />

      <div className="neo-border neo-shadow bg-muted p-8 md:p-12 rounded-2xl">
        <div className="max-w-3xl space-y-6">
          
          <h2 className="text-2xl md:text-3xl font-bold">
            One Layer. All AI.
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed">
            AI1NET is a unified orchestration layer that sits between users and AI models.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            Instead of relying on a single model, AI1NET dynamically selects the best one for every request — 
            whether it's text, code, image, or complex reasoning.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            Think of it as the intelligent routing system for the entire AI ecosystem.
          </p>

        </div>
      </div>
    </div>
  )
}