"use client"

import { useState, useMemo } from "react"
import { HeroSection } from "@/components/hero-section"
import { FilterBar, type FilterState } from "@/components/filter-bar"
import { DestinationsGrid } from "@/components/destinations-grid"
import { BookingModal } from "@/components/booking-modal"
import { TestimonialsSection } from "@/components/testimonials-section"
import { destinations, type Destination } from "@/lib/destinations-data"

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>({
    budget: "all",
    duration: "all",
    travelType: "all",
  })
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const filteredDestinations = useMemo(() => {
    return destinations.filter((d) => {
      const budgetMatch =
        filters.budget === "all" ||
        (filters.budget === "budget" && d.price < 1500) ||
        (filters.budget === "mid" && d.price >= 1500 && d.price <= 3000) ||
        (filters.budget === "luxury" && d.price > 3000)

      const durationMatch =
        filters.duration === "all" || d.durationCategory === filters.duration

      const typeMatch =
        filters.travelType === "all" || d.type === filters.travelType

      return budgetMatch && durationMatch && typeMatch
    })
  }, [filters])

  const handleBook = (destination: Destination) => {
    setSelectedDestination(destination)
    setModalOpen(true)
  }

  const handleHeroSearch = () => {
    // Scroll to destinations section on search
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main id="main-content" className="pt-24">
      <HeroSection onBookNow={handleHeroSearch} />

      <FilterBar filters={filters} onChange={setFilters} />

      <DestinationsGrid
        destinations={filteredDestinations}
        onBook={handleBook}
      />

      {/* Why Voyager section */}
      <WhyVoyagerSection />

      <TestimonialsSection />

      <BookingModal
        destination={selectedDestination}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </main>
  )
}

/* ─── Why Voyager Section ─── */
function WhyVoyagerSection() {
  const features = [
    {
      icon: "✦",
      title: "Expert Curation",
      description:
        "Every destination is personally vetted by our team of seasoned travel specialists with decades of on-the-ground experience.",
    },
    {
      icon: "⊕",
      title: "Seamless Booking",
      description:
        "From first search to final boarding pass — our end-to-end platform handles every detail so you can focus on the experience.",
    },
    {
      icon: "◎",
      title: "Verified Quality",
      description:
        "Only the finest hotels, guides, and experiences carry our Verified badge. Zero compromises on quality or comfort.",
    },
    {
      icon: "⊛",
      title: "24/7 Concierge",
      description:
        "A dedicated travel concierge is always on call — before, during, and after your journey — for complete peace of mind.",
    },
  ]

  return (
    <section
      aria-labelledby="why-voyager-heading"
      className="py-24 bg-secondary/40"
      id="packages"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            The Voyager Difference
          </p>
          <h2
            id="why-voyager-heading"
            className="font-serif text-4xl sm:text-5xl font-bold text-foreground text-balance"
          >
            Travel Reimagined, Delivered Flawlessly
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-background border border-border rounded-2xl p-7 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-2xl text-primary mb-4 font-serif" aria-hidden="true">
                {f.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed text-pretty">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
