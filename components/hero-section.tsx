"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, MapPin, Calendar, Users, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const DESTINATIONS = [
  "Santorini, Greece",
  "Maldives",
  "Kyoto, Japan",
  "Amalfi Coast, Italy",
  "Bali, Indonesia",
  "Patagonia, Chile",
  "Paris, France",
  "Bora Bora",
]

interface BookingSearchState {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
}

interface HeroSectionProps {
  onBookNow: (data: BookingSearchState) => void
}

export function HeroSection({ onBookNow }: HeroSectionProps) {
  const [search, setSearch] = useState<BookingSearchState>({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  })
  const [showSuggestions, setShowSuggestions] = useState(false)

  const filtered = DESTINATIONS.filter((d) =>
    d.toLowerCase().includes(search.destination.toLowerCase())
  )

  const handleSearch = () => {
    onBookNow(search)
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero — Find your dream destination"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Luxury travel destination — turquoise ocean at golden hour"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/65" />
      </div>

      {/* Hero Copy */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto mb-12 mt-20">
        <div className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
          <span className="size-2 rounded-full bg-ocean animate-pulse" aria-hidden="true" />
          <span className="text-white/90 text-xs font-medium tracking-widest uppercase">
            Trusted by 50,000+ Travellers
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance mb-6">
          Discover Your Next{" "}
          <span className="italic text-gradient">Journey.</span>
        </h1>


        <p className="text-white/75 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto text-pretty">
          Curated luxury travel experiences crafted for the discerning explorer.
          From hidden coastal retreats to cultural odysseys — your perfect journey begins here.
        </p>
      </div>

      {/* Booking Engine */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6">
        <div className="glass-panel rounded-2xl p-4 shadow-2xl shadow-black/40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

            {/* Destination */}
            <div className="relative lg:col-span-1">
              <label
                htmlFor="destination-input"
                className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-1.5 px-1"
              >
                Destination
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="destination-input"
                  type="text"
                  placeholder="Where to?"
                  value={search.destination}
                  onChange={(e) => {
                    setSearch((s) => ({ ...s, destination: e.target.value }))
                    setShowSuggestions(true)
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  className="w-full bg-white/10 border border-white/12 rounded-xl pl-10 pr-4 py-3.5 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:bg-white/16 transition-all"
                  aria-autocomplete="list"
                  aria-controls="destination-suggestions"
                  autoComplete="off"
                />
                {showSuggestions && search.destination && filtered.length > 0 && (
                  <ul
                    id="destination-suggestions"
                    role="listbox"
                    aria-label="Destination suggestions"
                    className="absolute top-full mt-2 left-0 right-0 bg-background border border-border rounded-xl shadow-2xl z-30 overflow-hidden"
                  >
                    {filtered.slice(0, 5).map((dest) => (
                      <li
                        key={dest}
                        role="option"
                        aria-selected={search.destination === dest}
                        className="flex items-center gap-2 px-4 py-3 text-sm text-foreground hover:bg-muted cursor-pointer transition-colors"
                        onMouseDown={() => {
                          setSearch((s) => ({ ...s, destination: dest }))
                          setShowSuggestions(false)
                        }}
                      >
                        <MapPin className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        {dest}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Check-in */}
            <div>
              <label
                htmlFor="checkin-input"
                className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-1.5 px-1"
              >
                Check In
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="checkin-input"
                  type="date"
                  value={search.checkIn}
                  onChange={(e) => setSearch((s) => ({ ...s, checkIn: e.target.value }))}
                  className="w-full bg-white/10 border border-white/12 rounded-xl pl-10 pr-4 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:bg-white/16 transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Check-out */}
            <div>
              <label
                htmlFor="checkout-input"
                className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-1.5 px-1"
              >
                Check Out
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="checkout-input"
                  type="date"
                  value={search.checkOut}
                  onChange={(e) => setSearch((s) => ({ ...s, checkOut: e.target.value }))}
                  className="w-full bg-white/15 border border-white/20 rounded-xl pl-10 pr-4 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:bg-white/20 transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Guests + Search */}
            <div className="flex gap-2">
              <div className="flex-1">
                <label
                  htmlFor="guests-input"
                  className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-1.5 px-1"
                >
                  Guests
                </label>
                <div className="relative">
                  <Users
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="guests-input"
                    value={search.guests}
                    onChange={(e) => setSearch((s) => ({ ...s, guests: Number(e.target.value) }))}
                    className="w-full bg-white/10 border border-white/12 rounded-xl pl-10 pr-3 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:bg-white/16 transition-all appearance-none [color-scheme:dark]"
                    aria-label="Number of guests"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="text-foreground bg-background">
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                <div className="h-6" aria-hidden="true" />
                <Button
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-ocean to-ocean-light text-primary-foreground rounded-xl px-5 py-3.5 h-auto shadow-lg transition-all duration-300 hover:scale-105 transform-gpu"
                  aria-label="Search destinations"
                >
                  <Search className="size-4" data-icon="inline-start" aria-hidden="true" />
                  <span className="hidden sm:inline">Search</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
          {[
            { value: "180+", label: "Destinations" },
            { value: "50K+", label: "Happy Travellers" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white font-serif">{stat.value}</div>
              <div className="text-white/55 text-xs tracking-widest uppercase mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <ArrowRight className="size-4 text-white/40 rotate-90" aria-hidden="true" />
      </div>
    </section>
  )
}
