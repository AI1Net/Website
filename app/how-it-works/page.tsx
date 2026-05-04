"use client"

import { Cpu, Search, Network, Coins, Layers, Sparkles } from "lucide-react"

export default function HowItWorksPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">

      {/* 🔷 Header */}
      <div className="text-center">
        <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight">
          How AI1Net Works
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          AI1Net is a unified network that connects you to the best AI tools in one place —
          making discovery, access, and usage simple.
        </p>
      </div>

      {/* 🔷 Core Explanation */}
      <section className="grid gap-6 md:grid-cols-3">

        <InfoCard
          icon={Search}
          title="Discover AI"
          desc="Browse and compare thousands of AI tools across categories like text, image, code, and automation."
        />

        <InfoCard
          icon={Cpu}
          title="Use AI"
          desc="Access multiple AI models from a single interface — no switching platforms or managing accounts."
        />

        <InfoCard
          icon={Network}
          title="Unified Network"
          desc="AI1Net connects different AI providers into one seamless system."
        />

      </section>

      {/* 🔷 Step Flow */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase text-center">
          Simple 4-Step Flow
        </h2>

        <div className="grid gap-6 md:grid-cols-4">

          <Step number="01" title="Sign Up">
            Create your AI1Net account and access the platform.
          </Step>

          <Step number="02" title="Discover">
            Search or explore AI tools based on your needs.
          </Step>

          <Step number="03" title="Use">
            Run AI models directly from one interface.
          </Step>

          <Step number="04" title="Earn">
            Get rewarded for using and contributing.
          </Step>

        </div>
      </section>

      {/* 🔷 What We Offer */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase text-center">
          What We Offer
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          <InfoCard
            icon={Layers}
            title="AI Aggregation"
            desc="One platform to access multiple AI tools and models."
          />

          <InfoCard
            icon={Sparkles}
            title="Smart Recommendations"
            desc="AI suggests the best tools based on your tasks."
          />

          <InfoCard
            icon={Coins}
            title="Reward System"
            desc="Earn tokens and benefits through usage and contributions."
          />

        </div>
      </section>

      {/* 🔷 System Vision */}
      <section className="text-center">
        <h2 className="font-display text-2xl uppercase mb-4">
          The AI Access Layer
        </h2>
        <p className="max-w-xl mx-auto text-muted-foreground">
          AI1Net acts as a layer between users and AI providers — simplifying access,
          reducing friction, and creating a decentralized AI economy.
        </p>
      </section>

      {/* 🔷 CTA */}
      <section className="text-center">
        <div className="neo-border neo-shadow bg-card p-10">
          <h2 className="font-display text-2xl uppercase">
            Start Using AI1Net
          </h2>
          <p className="mt-2 text-muted-foreground">
            Discover and use the best AI tools today.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="neo-border neo-shadow bg-primary text-primary-foreground px-6 py-3">
              Explore AI
            </button>
            <button className="neo-border neo-hover px-6 py-3">
              View Ecosystem
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

/* 🔹 Info Card */
function InfoCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: any
  title: string
  desc: string
}) {
  return (
    <div className="neo-border neo-shadow bg-card p-6">
      <div className="neo-border mb-4 inline-flex h-12 w-12 items-center justify-center bg-primary">
        <Icon className="h-6 w-6 text-primary-foreground" />
      </div>
      <h3 className="font-display text-lg">{title}</h3>
      <p className="mt-2 text-muted-foreground text-sm">{desc}</p>
    </div>
  )
}

/* 🔹 Step Card */
function Step({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="neo-border neo-shadow bg-card p-6 text-center">
      <div className="text-sm text-muted-foreground mb-2">{number}</div>
      <h3 className="font-display text-lg">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  )
}