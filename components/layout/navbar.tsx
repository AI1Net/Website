"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Coins, Network, Layers, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/token", label: "$AI1NET", icon: Coins },
  { href: "/how-it-works", label: "How It Works", icon: Layers },
  { href: "/ecosystem", label: "Ecosystem", icon: Network },
]

export function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b-3 border-foreground bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="neo-border neo-shadow-sm bg-primary px-3 py-1">
            <span className="font-display text-xl tracking-tight text-primary-foreground">
              AI1<span className="text-secondary">NET</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Button
                variant={pathname.startsWith(href) ? "default" : "ghost"}
                className={cn(
                  "neo-border neo-hover gap-2",
                  pathname.startsWith(href)
                    ? "neo-shadow-sm bg-primary text-primary-foreground"
                    : "bg-background",
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">

          {/* Theme Toggle */}
          <Button
            variant="outline"
            size="icon"
            className="neo-border neo-hover neo-shadow-sm bg-transparent"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon" className="neo-border neo-shadow-sm bg-transparent">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="neo-border w-80 border-l-3 bg-background p-0">
              <div className="flex h-full flex-col">

                {/* Header */}
                <div className="flex items-center justify-between border-b-3 border-foreground p-4">
                  <span className="font-display text-lg">AI1NET</span>
                  <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Nav */}
                <nav className="flex flex-col gap-1 p-4">
                  {navLinks.map(({ href, label, icon: Icon }) => (
                    <Link key={href} href={href} onClick={() => setOpen(false)}>
                      <Button
                        variant={pathname.startsWith(href) ? "default" : "ghost"}
                        className={cn(
                          "neo-border w-full justify-start gap-3",
                          pathname.startsWith(href)
                            ? "neo-shadow-sm bg-primary text-primary-foreground"
                            : "bg-background",
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        {label}
                      </Button>
                    </Link>
                  ))}
                </nav>

              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}