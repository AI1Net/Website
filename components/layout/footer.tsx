"use client"

import Link from "next/link"
import {
  Cpu,
  Coins,
  Layers,
  Network,
  Code,
  Sparkles,
  FileText,
  Send,
  Github,
} from "lucide-react"

const footerLinks = [
  { href: "/ai1net", label: "$AI1NET", icon: Coins },
  { href: "/how-it-works", label: "How It Works", icon: Sparkles },
  { href: "/ecosystem", label: "Ecosystem", icon: Network },
]

const socialLinks = [
  {
    href: "https://docs.ai1net.xyz",
    label: "Documentation",
    icon: FileText,
  },
  {
    href: "https://t.me/Ai1_Net",
    label: "Telegram",
    icon: Send,
  },
  {
    href: "https://x.com/AI1Net",
    label: "X",
    icon: Network, // you can replace this later with a custom X icon if needed
  },
  {
    href: "https://github.com/ai1net", // change to real repo
    label: "GitHub",
    icon: Github,
  },
]

export function Footer() {
  return (
    <footer className="border-t-3 border-foreground bg-muted">
      <div className="container mx-auto px-4 py-8">

        <div className="grid gap-8 md:grid-cols-3">

          {/* 🔷 BRAND */}
          <div className="space-y-4">
            <div className="neo-border neo-shadow-sm inline-block bg-primary px-3 py-1">
              <span className="font-display text-xl tracking-tight text-primary-foreground">
                AI1<span className="text-secondary">NET</span>
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              One-stop access to the world of AI. Discover, compare, and use multiple AI models in a unified network.
            </p>

            <div className="flex gap-2">
              <div className="neo-border neo-shadow-sm bg-primary px-2 py-1 text-xs text-primary-foreground">
                AI
              </div>
              <div className="neo-border neo-shadow-sm bg-accent px-2 py-1 text-xs text-accent-foreground">
                WEB3
              </div>
              <div className="neo-border neo-shadow-sm bg-secondary px-2 py-1 text-xs text-secondary-foreground">
                DEFI
              </div>
            </div>
          </div>

          {/* 🔷 NAVIGATION */}
          <div>
            <h3 className="mb-4 font-display text-lg">NAVIGATION</h3>

            <ul className="space-y-2">
              {footerLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 🔷 ECOSYSTEM + SOCIAL */}
          <div>
            <h3 className="mb-4 font-display text-lg">ECOSYSTEM</h3>

            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                AI Aggregation Layer
              </li>
              <li className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-primary" />
                Multi-Model Access
              </li>
              <li className="flex items-center gap-2">
                <Coins className="h-4 w-4 text-primary" />
                Token Economy
              </li>
              <li className="flex items-center gap-2">
                <Code className="h-4 w-4 text-primary" />
                Developer Platform
              </li>
            </ul>

            {/* 🔗 SOCIAL LINKS */}
            <div className="mt-6">
              <h4 className="mb-2 font-display text-sm">CONNECT</h4>

              <div className="flex flex-wrap gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    className="neo-border neo-hover neo-shadow-sm flex items-center gap-2 bg-background px-3 py-2 text-xs"
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              AI1Net acts as a unified AI access layer and does not host models directly.
            </p>
          </div>
        </div>

        {/* 🔻 BOTTOM */}
        <div className="mt-8 border-t-2 border-foreground/20 pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} AI1Net — All rights reserved</p>

          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-primary">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-primary">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}