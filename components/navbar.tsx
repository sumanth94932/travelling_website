"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X, Globe, ChevronDown } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Voyager home">
            <div className="size-8 rounded-full bg-gradient-to-r from-ocean to-ocean-light flex items-center justify-center shrink-0">
              <Globe
                className={cn(
                  "size-4 transition-transform duration-500 text-white",
                  scrolled ? "scale-95" : "scale-100"
                )}
                aria-hidden="true"
              />
            </div>
            <span
              className={cn(
                "font-serif text-2xl font-bold tracking-tight transition-all duration-500",
                scrolled ? "text-foreground" : "text-gradient"
              )}
            >
              Voyager
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 nav-underline",
                  scrolled
                    ? "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    : "text-white/90 hover:text-white hover:bg-white/8"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors duration-300",
                scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              )}
              aria-label="Select language"
            >
              EN <ChevronDown className="size-3" aria-hidden="true" />
            </button>
            <Button
              size="sm"
              className="rounded-full px-6 bg-gradient-to-r from-ocean to-ocean-light text-primary-foreground hover:scale-105 font-medium shadow-2xl shadow-ocean/20 transform-gpu"
              aria-label="Book your trip now"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              scrolled
                ? "text-foreground hover:bg-secondary"
                : "text-white hover:bg-white/10"
            )}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        role="navigation"
        aria-label="Mobile navigation"
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-background/98 backdrop-blur-md border-b border-border",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-border mt-2">
            <Button
              className="w-full rounded-full bg-primary text-primary-foreground hover:bg-ocean-dark"
              aria-label="Book your trip now"
            >
              Book Now
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
