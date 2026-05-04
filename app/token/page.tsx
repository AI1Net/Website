"use client"

import { Coins, Zap, Shield, Vote, Gift, Layers } from "lucide-react"

export default function TokenPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">

      {/* 🔷 Header */}
      <div className="text-center">
        <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight">
          $AI1NET
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          The native token powering the AI1Net ecosystem — enabling access, rewards, and decentralized control.
        </p>
      </div>

      {/* 🔷 Token Utility */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase">Token Utility</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Feature icon={Zap} title="Access AI">
            Use $AI1NET to pay for AI tools, API usage, and premium models.
          </Feature>

          <Feature icon={Gift} title="Earn Rewards">
            Earn tokens by using AI, completing tasks, and contributing to the network.
          </Feature>

          <Feature icon={Shield} title="Staking Benefits">
            Hold and stake tokens to unlock premium features and reduced costs.
          </Feature>

          <Feature icon={Vote} title="Governance">
            Vote on new AI integrations, features, and ecosystem decisions.
          </Feature>

          <Feature icon={Layers} title="AI Infrastructure">
            Power the unified AI layer connecting multiple providers.
          </Feature>

          <Feature icon={Coins} title="AI Economy">
            Create a self-sustaining ecosystem where users and builders earn value.
          </Feature>
        </div>
      </section>

      {/* 🔷 How Token Works */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase">How It Works</h2>

        <div className="grid gap-6 md:grid-cols-4">
          <Step number="01" title="Get Token">
            Buy, earn, or receive $AI1NET from platform activity.
          </Step>

          <Step number="02" title="Use">
            Spend tokens to access AI tools and services.
          </Step>

          <Step number="03" title="Earn">
            Complete tasks, contribute, and get rewarded.
          </Step>

          <Step number="04" title="Govern">
            Participate in voting and shape the network.
          </Step>
        </div>
      </section>

      {/* 🔷 Ecosystem Loop */}
      <section className="text-center">
        <h2 className="font-display text-2xl mb-4 uppercase">The AI1Net Loop</h2>
        <p className="max-w-xl mx-auto text-muted-foreground">
          A continuous cycle where users access AI, contribute value, and earn rewards — creating a decentralized AI economy.
        </p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <LoopCard>Use AI</LoopCard>
          <LoopCard>Earn Tokens</LoopCard>
          <LoopCard>Stake & Hold</LoopCard>
          <LoopCard>Govern Network</LoopCard>
        </div>
      </section>

      {/* 🔷 CTA */}
      <section className="text-center">
        <div className="neo-border neo-shadow bg-card p-10">
          <h2 className="font-display text-2xl uppercase">Join the AI Economy</h2>
          <p className="mt-2 text-muted-foreground">
            Be part of the network that connects all AI.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="neo-border neo-shadow bg-primary text-primary-foreground px-6 py-3">
              Get $AI1NET
            </button>
            <button className="neo-border neo-hover px-6 py-3">
              Explore AI
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

/* 🔹 Feature Card */
function Feature({
  icon: Icon,
  title,
  children,
}: {
  icon: any
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="neo-border neo-shadow bg-card p-6">
      <div className="neo-border mb-4 inline-flex h-12 w-12 items-center justify-center bg-primary">
        <Icon className="h-6 w-6 text-primary-foreground" />
      </div>
      <h3 className="font-display text-lg">{title}</h3>
      <p className="mt-2 text-muted-foreground text-sm">{children}</p>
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

/* 🔹 Loop Card */
function LoopCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="neo-border neo-shadow bg-muted p-4">
      <span className="font-medium">{children}</span>
    </div>
  )
}