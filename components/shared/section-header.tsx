import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  href?: string
  linkLabel?: string
  className?: string
}

export function SectionHeader({ title, description, href, linkLabel = "View All", className }: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div>
        <h2 className="font-display text-2xl uppercase tracking-tight md:text-3xl text-balance">{title}</h2>
        {description && <p className="mt-1 text-muted-foreground text-pretty">{description}</p>}
      </div>
      {href && (
        <Link href={href}>
          <Button variant="outline" className="neo-border neo-hover neo-shadow-sm gap-2 bg-transparent">
            {linkLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      )}
    </div>
  )
}
