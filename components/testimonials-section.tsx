"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  location: string
  avatar: string
  destination: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophia Laurent",
    location: "London, UK",
    avatar: "SL",
    destination: "Santorini, Greece",
    rating: 5,
    text: "Voyager crafted the most seamless honeymoon experience we could have imagined. From the private villa overlooking the caldera to the curated dining reservations — every detail was flawlessly executed. We felt like the only two people on the island.",
    date: "September 2025",
  },
  {
    id: 2,
    name: "Marcus Chen",
    location: "Singapore",
    avatar: "MC",
    destination: "Maldives",
    rating: 5,
    text: "The overwater bungalow experience was truly once-in-a-lifetime. Voyager's team handled every transfer, every activity booking, and every special request without a single hiccup. Worth every penny and then some.",
    date: "August 2025",
  },
  {
    id: 3,
    name: "Elena Vasquez",
    location: "New York, USA",
    avatar: "EV",
    destination: "Kyoto, Japan",
    rating: 5,
    text: "As someone who travels 3–4 times a year for work and leisure, I have high expectations. Voyager exceeded every single one. The private tea ceremony they arranged was something I will cherish for the rest of my life.",
    date: "October 2025",
  },
  {
    id: 4,
    name: "James & Aisha Okonkwo",
    location: "Lagos, Nigeria",
    avatar: "JA",
    destination: "Amalfi Coast, Italy",
    rating: 5,
    text: "Our anniversary trip along the Amalfi Coast was nothing short of cinematic. The boutique hotel Voyager selected had views I thought only existed in films. Impeccable service from start to finish.",
    date: "July 2025",
  },
  {
    id: 5,
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "PS",
    destination: "Patagonia, Chile",
    rating: 5,
    text: "I always dreamed of trekking in Patagonia but wasn't sure how to plan it. Voyager built a custom 12-day adventure itinerary that balanced wilderness with comfort perfectly. The guided glacier hike was unforgettable.",
    date: "November 2025",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-3.5",
            i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function AvatarInitials({ initials, index }: { initials: string; index: number }) {
  const palettes = [
    "bg-ocean text-primary-foreground",
    "bg-emerald-600 text-white",
    "bg-amber-600 text-white",
    "bg-rose-600 text-white",
    "bg-violet-600 text-white",
  ]
  return (
    <div
      className={cn(
        "size-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
        palettes[index % palettes.length]
      )}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  const current = testimonials[active]
  const prevIdx = (active - 1 + testimonials.length) % testimonials.length
  const nextIdx = (active + 1) % testimonials.length

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative py-24 bg-foreground overflow-hidden"
      id="about"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <Quote className="absolute top-12 left-12 size-48 text-white" />
        <Quote className="absolute bottom-12 right-12 size-48 text-white rotate-180" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-ocean-light text-sm font-semibold uppercase tracking-widest mb-3">
            Social Proof
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-4xl sm:text-5xl font-bold text-white text-balance"
          >
            Stories from Our Travellers
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto text-pretty">
            Real experiences from real travellers. Over 50,000 journeys and counting.
          </p>
        </div>

        {/* Main testimonial */}
        <div className="relative">
          <div
            className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 max-w-3xl mx-auto"
            role="region"
            aria-live="polite"
            aria-atomic="true"
            aria-label="Current testimonial"
          >
            <Quote className="size-8 text-ocean-light mb-6 opacity-80" aria-hidden="true" />
            <p className="text-white/85 text-lg sm:text-xl leading-relaxed font-serif italic text-pretty">
              &ldquo;{current.text}&rdquo;
            </p>
            <div className="flex items-center gap-4 mt-8">
              <AvatarInitials initials={current.avatar} index={active} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white">{current.name}</div>
                <div className="text-white/45 text-xs mt-0.5">{current.location}</div>
                <div className="flex items-center gap-3 mt-1.5">
                  <StarRating rating={current.rating} />
                  <span className="text-white/40 text-xs">·</span>
                  <span className="text-ocean-light text-xs font-medium">{current.destination}</span>
                  <span className="text-white/30 text-xs">·</span>
                  <span className="text-white/35 text-xs">{current.date}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 max-w-3xl mx-auto">
            {/* Preview prev */}
            <div className="hidden sm:flex items-center gap-3 max-w-[180px]">
              <AvatarInitials initials={testimonials[prevIdx].avatar} index={prevIdx} />
              <div className="min-w-0">
                <div className="text-white/40 text-xs truncate">{testimonials[prevIdx].name}</div>
                <div className="text-white/25 text-[10px] truncate">{testimonials[prevIdx].destination}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="size-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-200"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={cn(
                      "rounded-full transition-all duration-300",
                      i === active
                        ? "w-6 h-2 bg-primary"
                        : "size-2 bg-white/25 hover:bg-white/50"
                    )}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next testimonial"
                className="size-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-200"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Preview next */}
            <div className="hidden sm:flex items-center gap-3 max-w-[180px] justify-end">
              <div className="min-w-0 text-right">
                <div className="text-white/40 text-xs truncate">{testimonials[nextIdx].name}</div>
                <div className="text-white/25 text-[10px] truncate">{testimonials[nextIdx].destination}</div>
              </div>
              <AvatarInitials initials={testimonials[nextIdx].avatar} index={nextIdx} />
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-8 mt-16 flex-wrap">
          {[
            { value: "50,000+", label: "Verified Reviews" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "180+", label: "Destinations" },
            { value: "12+", label: "Years of Excellence" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-3xl font-bold text-white font-serif">{item.value}</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
