"use client"

import Image from "next/image"
import { useState } from "react"
import { Star, Shield, Clock, ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Destination } from "@/lib/destinations-data"

interface DestinationCardProps {
  destination: Destination
  onBook: (destination: Destination) => void
  className?: string
}

function DestinationCard({ destination, onBook, className }: DestinationCardProps) {
  const [imgError, setImgError] = useState(false)

  const discount = Math.round(
    ((destination.originalPrice - destination.price) / destination.originalPrice) * 100
  )

  return (
    <article
      className={cn(
        "destination-card group relative overflow-hidden rounded-2xl bg-card border border-border",
        "cursor-pointer transition-all duration-400",
        "hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1",
        className
      )}
      onClick={() => onBook(destination)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onBook(destination)}
      aria-label={`Book ${destination.name}, ${destination.country} — from $${destination.price.toLocaleString()}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden w-full h-full min-h-[220px]">
        <Image
          src={imgError ? "/images/dest-placeholder.svg" : destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          className="destination-img object-cover object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          onError={() => setImgError(true)}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          {destination.verified && (
            <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Shield className="size-2.5" aria-hidden="true" />
              Verified
            </span>
          )}
          {discount > 0 && (
            <span className="bg-emerald-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Top-right — type badge */}
        <div className="absolute top-4 right-4">
          <span className="bg-black/40 backdrop-blur-sm border border-white/20 text-white text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full capitalize">
            {destination.type}
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-end justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <Star className="size-3 fill-amber-400 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="text-white text-xs font-medium">{destination.rating}</span>
                <span className="text-white/50 text-xs">({destination.reviewCount.toLocaleString()})</span>
              </div>
              <h3 className="font-serif text-white font-bold text-xl leading-tight truncate">
                {destination.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-white/65 text-xs">{destination.country}</span>
                <span className="text-white/30 text-xs">·</span>
                <Clock className="size-2.5 text-white/50" aria-hidden="true" />
                <span className="text-white/65 text-xs">{destination.duration}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {destination.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] text-white/60 bg-white/10 border border-white/15 px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="text-right shrink-0">
              {destination.originalPrice > destination.price && (
                <div className="text-white/40 text-xs line-through">
                  ${destination.originalPrice.toLocaleString()}
                </div>
              )}
              <div className="text-white font-bold text-xl font-serif">
                ${destination.price.toLocaleString()}
              </div>
              <div className="text-white/50 text-[10px]">per person</div>
              <button
                className="mt-2 flex items-center gap-1 bg-primary/90 hover:bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200 hover:scale-105 ml-auto"
                onClick={(e) => { e.stopPropagation(); onBook(destination) }}
                aria-label={`Book ${destination.name}`}
              >
                Book <ArrowUpRight className="size-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

interface DestinationsGridProps {
  destinations: Destination[]
  onBook: (destination: Destination) => void
}

export function DestinationsGrid({ destinations, onBook }: DestinationsGridProps) {
  if (destinations.length === 0) {
    return (
      <div className="py-24 text-center" role="status" aria-live="polite">
        <p className="text-muted-foreground text-lg">No destinations match your filters.</p>
        <p className="text-muted-foreground/60 text-sm mt-2">Try adjusting your filter criteria.</p>
      </div>
    )
  }

  const [first, second, ...rest] = destinations

  return (
    <section aria-label="Featured destinations" id="destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
              Handpicked for You
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground text-balance">
              Featured Destinations
            </h2>
          </div>
          <p className="hidden md:block text-muted-foreground text-sm max-w-xs text-right text-pretty">
            Every package is curated by our expert travel team and verified for quality.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-live="polite"
          aria-relevant="all"
        >
          {/* Large featured card — spans 2 cols on lg */}
          {first && (
            <DestinationCard
              destination={first}
              onBook={onBook}
              className="lg:col-span-2 min-h-[420px]"
            />
          )}
          {/* Second featured card — tall on lg */}
          {second && (
            <DestinationCard
              destination={second}
              onBook={onBook}
              className="lg:row-span-2 min-h-[420px] lg:min-h-0"
            />
          )}
          {/* Remaining cards */}
          {rest.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onBook={onBook}
              className="min-h-[280px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
