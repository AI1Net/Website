import { Cpu, Network, Search, Coins, Layers, Sparkles } from "lucide-react"

const features = [
  {
    icon: Search,
    title: "AI Discovery",
    description:
      "Find the best AI tools instantly. Compare models, pricing, and performance across one unified platform.",
    color: "bg-primary",
  },
  {
    icon: Network,
    title: "Unified Access",
    description:
      "Use multiple AI models from a single interface. No more switching apps or managing multiple accounts.",
    color: "bg-accent",
  },
  {
    icon: Cpu,
    title: "Multi-AI Engine",
    description:
      "Run and interact with different AI systems in one place — text, image, code, and automation.",
    color: "bg-secondary",
  },
  {
    icon: Coins,
    title: "Earn & Rewards",
    description:
      "Get rewarded with AI1 tokens for using the platform, completing tasks, and contributing to the ecosystem.",
    color: "bg-primary",
  },
  {
    icon: Layers,
    title: "AI Layer Infrastructure",
    description:
      "AI1Net acts as a unified layer connecting different AI providers into one seamless network.",
    color: "bg-accent",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    description:
      "AI1Net suggests the best tools for your needs — faster, cheaper, and more efficient.",
    color: "bg-secondary",
  },
]

export function FeaturesSection() {
  return (
    <section className="border-y-3 border-foreground bg-muted py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl uppercase tracking-tight md:text-4xl text-balance">
            Everything You Need for AI
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground text-pretty">
            Discover, access, and earn from the world’s best AI tools — all in one network.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="neo-border neo-hover neo-shadow group bg-card p-6 transition-all">
              <div
                className={`neo-border neo-shadow-sm mb-4 inline-flex h-12 w-12 items-center justify-center ${feature.color}`}
              >
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl text-card-foreground">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}