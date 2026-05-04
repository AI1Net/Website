import { UserPlus, Search, Cpu, Coins } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Sign Up",
    description: "Create your AI1Net account and get instant access to the network.",
    color: "bg-primary",
  },
  {
    icon: Search,
    title: "Discover",
    description: "Search or browse the best AI tools across multiple categories.",
    color: "bg-accent",
  },
  {
    icon: Cpu,
    title: "Use",
    description: "Access and run multiple AI models from one unified interface.",
    color: "bg-secondary",
  },
  {
    icon: Coins,
    title: "Earn",
    description: "Get rewarded for activity, tasks, and contributions within the ecosystem.",
    color: "bg-primary",
  },
]

export function HowItWorksSection() {
  return (
    <section className="border-y-3 border-foreground bg-background py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl uppercase tracking-tight md:text-4xl text-balance">
            How It Works
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground text-pretty">
            Start using AI in minutes — no complexity, no confusion.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="neo-border neo-shadow neo-hover group bg-card p-6 text-center transition-all"
            >
              {/* Icon */}
              <div
                className={`neo-border neo-shadow-sm mx-auto mb-4 flex h-14 w-14 items-center justify-center ${step.color}`}
              >
                <step.icon className="h-6 w-6 text-primary-foreground" />
              </div>

              {/* Step Number */}
              <div className="mb-2 font-mono text-sm text-muted-foreground">
                STEP {index + 1}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl text-card-foreground">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}