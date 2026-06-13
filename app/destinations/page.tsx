"use client"

import { useState, useMemo } from "react"
import { FilterBar, type FilterState } from "@/components/filter-bar"
import { DestinationsGrid } from "@/components/destinations-grid"
import { BookingModal } from "@/components/booking-modal"
import { destinations, type Destination } from "@/lib/destinations-data"

export default function DestinationsPage() {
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

  return (
    <main id="main-content" className="pt-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            All Destinations
          </p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">
            Explore the World
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Browse our complete collection of handpicked destinations. Filter by budget, duration, and travel type to find your perfect getaway.
          </p>
        </div>
      </section>

      <FilterBar filters={filters} onChange={setFilters} />

      <DestinationsGrid
        destinations={filteredDestinations}
        onBook={handleBook}
      />

      <BookingModal
        destination={selectedDestination}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </main>
  )
}
