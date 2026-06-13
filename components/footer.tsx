import Link from "next/link"
import { Globe, Mail, Phone, MapPin, Code2, Heart } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  Destinations: [
    { label: "Santorini, Greece", href: "#" },
    { label: "Maldives", href: "#" },
    { label: "Kyoto, Japan", href: "#" },
    { label: "Amalfi Coast, Italy", href: "#" },
    { label: "Bali, Indonesia", href: "#" },
    { label: "Patagonia", href: "#" },
  ],
  Packages: [
    { label: "Luxury Escapes", href: "#" },
    { label: "Adventure Tours", href: "#" },
    { label: "Cultural Journeys", href: "#" },
    { label: "Beach & Island", href: "#" },
    { label: "Honeymoon Packages", href: "#" },
    { label: "Group Travel", href: "#" },
  ],
  Company: [
    { label: "About Voyager", href: "#about" },
    { label: "Our Team", href: "#" },
    { label: "Press & Media", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Partner with Us", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
  Support: [
    { label: "Help Centre", href: "#contact" },
    { label: "Booking FAQ", href: "#" },
    { label: "Cancellation Policy", href: "#" },
    { label: "Travel Insurance", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer
      className="bg-foreground text-background/80"
      role="contentinfo"
      id="contact"
      aria-label="Site footer"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="#" className="flex items-center gap-2 mb-6" aria-label="Voyager home">
              <div className="size-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Globe className="size-5 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">Voyager</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs text-pretty mb-6">
              Premium travel experiences for the discerning explorer. Crafting unforgettable journeys across 180+ destinations worldwide since 2012.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { icon: MapPin, text: "12 Mayfair Row, London W1K 5TH" },
                { icon: Phone, text: "+1 (888) 900-VOYAGER" },
                { icon: Mail, text: "hello@voyager.travel" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-white/45">
                  <Icon className="size-3.5 shrink-0 text-ocean-light" aria-hidden="true" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-xs uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/45 hover:text-white/90 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div className="mt-14 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between">
          <div>
            <h3 className="text-white font-serif text-xl font-bold">Stay Inspired</h3>
            <p className="text-white/45 text-sm mt-1">
              Exclusive deals, curated itineraries, and travel inspiration — delivered weekly.
            </p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto flex-shrink-0">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 sm:w-64 bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:bg-white/15 transition-all"
              aria-label="Email address for newsletter"
            />
            <button className="bg-primary hover:bg-ocean-dark text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 shrink-0">
              Subscribe
            </button>
          </div>
        </div>

        <Separator className="mt-12 mb-8 bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Voyager Travel, Inc. All rights reserved.
          </p>

          {/* Developer Credit */}
          <div
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"
            aria-label="Developer credit"
          >
            <Code2 className="size-3.5 text-ocean-light shrink-0" aria-hidden="true" />
              <span className="text-white/45 text-xs">
              Designed &amp; Developed by{" "}
              <span className="text-white/80 font-semibold hover:text-ocean-light transition-colors cursor-default">
                You{/* ← Replace with your name */}
              </span>
            </span>
            <Heart className="size-3 text-rose-400 fill-rose-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/35 hover:text-white/70 text-xs transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
