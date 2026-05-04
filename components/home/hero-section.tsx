"use client"

import Link from "next/link"
import { Sparkles, Cpu, Network, Coins, BrainCircuit, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"

const icons = Array.from({ length: 18 }).map((_, i) => {
  const pool = [Cpu, BrainCircuit, Network, Bot]
  return pool[i % pool.length]
})

const colors = [
  "text-primary/40",
  "text-accent/40",
  "text-secondary/40",
]

const floatingPositions = Array.from({ length: 18 }).map((_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
}))

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b-3 border-foreground bg-background">

      {/* Background Grid */}
      <div className="absolute inset-0 retro-grid opacity-20" />

      {/* 🔷 Floating AI Icons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {icons.map((Icon, i) => (
          <FloatingIcon
            key={i}
            delay={`${i * 0.5}s`}
            duration={`${14 + (i % 5)}s`}
            style={floatingPositions[i]}
          >
            <Icon className={`h-10 w-10 ${colors[i % 3]}`} />
          </FloatingIcon>
        ))}
      </div>

      {/* 🔷 Main Content */}
      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">

          {/* Badge */}
          <div className="neo-border neo-shadow-sm mb-6 inline-flex items-center gap-2 bg-secondary px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium uppercase tracking-wide">
              One Network. All AI.
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl uppercase tracking-tight md:text-6xl lg:text-7xl text-balance">
            <span className="block">Access Every</span>
            <span className="block text-glow text-primary">AI in One Place</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl text-pretty">
            AI1Net is your one-stop gateway to discover, compare, and use the best AI tools —
            powered by a decentralized ecosystem.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="https://app.ai1net.xyz/">
              <Button className="neo-border neo-hover neo-shadow gap-2 bg-primary text-primary-foreground">
                <Cpu className="h-5 w-5" />
                Explore AI
              </Button>
            </Link>

            <Link href="https://app.ai1net.xyz/">
              <Button variant="outline" className="neo-border neo-hover neo-shadow gap-2">
                <Network className="h-5 w-5" />
                Open Dashboard
              </Button>
            </Link>

            <Link href="/token">
              <Button variant="outline" className="neo-border neo-hover neo-shadow gap-2">
                <Coins className="h-5 w-5" />
                AI1 Token
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 md:gap-8">
            <div className="neo-border neo-shadow bg-card p-4 md:p-6">
              <div className="font-display text-2xl md:text-4xl text-primary">1000+</div>
              <div className="text-sm text-muted-foreground">AI Tools</div>
            </div>

            <div className="neo-border neo-shadow bg-card p-4 md:p-6">
              <div className="font-display text-2xl md:text-4xl text-accent">1</div>
              <div className="text-sm text-muted-foreground">Unified Network</div>
            </div>

            <div className="neo-border neo-shadow bg-card p-4 md:p-6">
              <div className="font-display text-2xl md:text-4xl text-secondary-foreground">∞</div>
              <div className="text-sm text-muted-foreground">AI Possibilities</div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex h-3">
        <div className="flex-1 bg-primary" />
        <div className="flex-1 bg-accent" />
        <div className="flex-1 bg-secondary" />
        <div className="flex-1 bg-primary" />
        <div className="flex-1 bg-accent" />
      </div>
    </section>
  )
}

/* 🔷 Floating Animation Component */
function FloatingIcon({
  children,
  delay,
  duration,
  style,
}: {
  children: React.ReactNode
  delay: string
  duration: string
  style: React.CSSProperties
}) {
  return (
    <div
      className="absolute animate-drift"
      style={{
        ...style,
        animationDelay: delay,
        animationDuration: duration,
      }}
    >
      {children}
    </div>
  )
}