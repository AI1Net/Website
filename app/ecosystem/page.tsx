"use client"

import { motion } from "framer-motion"
import {
  Users,
  Cpu,
  Coins,
  Layers,
  Network,
  Code,
  Database,
  ShieldCheck,
  Vote,
  RefreshCw,
} from "lucide-react"

/* 🔷 TOKEN ECONOMY DIAGRAM */
function TokenEconomyDiagram() {
  return (
    <div className="neo-border neo-shadow bg-card p-10 flex flex-col items-center">

      <h3 className="font-display text-xl uppercase mb-2">
        Token Economy Flow
      </h3>

      <p className="text-muted-foreground text-center max-w-md mb-10">
        $AI1NET powers a circular economy — enabling access, rewards, staking, and governance.
      </p>

      <div className="relative w-80 h-80">

        {/* CENTER TOKEN */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="neo-border neo-shadow bg-primary text-primary-foreground p-6 text-center z-10"
          >
            <Coins className="mx-auto mb-2 h-6 w-6" />
            $AI1NET
          </motion.div>
        </div>

        {/* NODES */}
        <Node icon={Users} label="Users" position="top" delay={0} />
        <Node icon={Cpu} label="AI Usage" position="right" delay={0.2} />
        <Node icon={Coins} label="Rewards" position="bottom" delay={0.4} />
        <Node icon={ShieldCheck} label="Staking" position="left" delay={0.6} />
        <Node icon={Vote} label="Governance" position="top-left" delay={0.8} />

        {/* ROTATING LOOP ICON */}
        <motion.div
          className="absolute bottom-2 right-2"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        >
          <RefreshCw className="h-5 w-5 text-muted-foreground" />
        </motion.div>

        {/* FLOW DOT */}
        <motion.div
          className="absolute h-2 w-2 bg-primary rounded-full"
          animate={{
            x: [0, 120, 120, 0, -120, -120, 0],
            y: [-120, -120, 0, 120, 120, 0, -120],
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: "linear",
          }}
          style={{ top: "50%", left: "50%" }}
        />
      </div>
    </div>
  )
}

/* 🔹 NODE */
type Position = "top" | "right" | "bottom" | "left" | "top-left"

function Node({
  icon: Icon,
  label,
  position,
  delay,
}: {
  icon: React.ElementType
  label: string
  position: Position
  delay: number
}) {
  const positions: Record<Position, string> = {
    top: "top-0 left-1/2 -translate-x-1/2",
    right: "right-0 top-1/2 -translate-y-1/2",
    bottom: "bottom-0 left-1/2 -translate-x-1/2",
    left: "left-0 top-1/2 -translate-y-1/2",
    "top-left": "top-4 left-4",
  }

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay }}
      className={`absolute ${positions[position]} neo-border neo-shadow bg-muted p-3 text-center`}
    >
      <Icon className="mx-auto mb-1 h-4 w-4 text-primary" />
      <p className="text-xs">{label}</p>
    </motion.div>
  )
}

/* 🔷 PAGE */
export default function EcosystemPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight">
          AI1Net Ecosystem
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          A decentralized network connecting users, AI providers, and developers — powered by $AI1NET.
        </p>
      </div>

      {/* TOKEN DIAGRAM */}
      <TokenEconomyDiagram />

      {/* CORE PARTICIPANTS */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase text-center">
          Core Participants
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <Card icon={Users} title="Users">
            Discover AI tools, earn rewards, and participate in governance.
          </Card>

          <Card icon={Cpu} title="AI Providers">
            Integrate models and monetize usage globally.
          </Card>

          <Card icon={Code} title="Developers">
            Build apps and integrations on AI1Net infrastructure.
          </Card>
        </div>
      </section>

      {/* INFRA */}
      <section>
        <h2 className="font-display text-2xl mb-6 uppercase text-center">
          Infrastructure
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={Layers} title="AI Aggregation Layer">
            Unified interface for all AI models.
          </Card>

          <Card icon={Network} title="Routing System">
            Smart model selection per request.
          </Card>

          <Card icon={Database} title="Data Layer">
            Usage optimization & personalization.
          </Card>

          <Card icon={Coins} title="Token Layer">
            Payments, rewards, governance.
          </Card>

          <Card icon={Code} title="Developer Layer">
            APIs & SDKs for builders.
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <div className="neo-border neo-shadow bg-card p-10">
          <h2 className="font-display text-2xl uppercase">
            Join the Ecosystem
          </h2>

          <p className="mt-2 text-muted-foreground">
            Be part of the network that connects all AI.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="neo-border neo-shadow bg-primary text-primary-foreground px-6 py-3">
              Start Exploring
            </button>
            <button className="neo-border neo-hover px-6 py-3">
              Get $AI1NET
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

/* 🔹 CARD */
function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType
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