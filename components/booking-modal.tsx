"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Check,
  ChevronRight,
  Star,
  Users,
  Calendar,
  CreditCard,
  Shield,
  MapPin,
  Clock,
} from "lucide-react"
import type { Destination } from "@/lib/destinations-data"

interface BookingModalProps {
  destination: Destination | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Step = 1 | 2 | 3

const STEPS = [
  { id: 1 as Step, label: "Trip Details" },
  { id: 2 as Step, label: "Travellers" },
  { id: 3 as Step, label: "Confirmation" },
]

interface BookingFormData {
  checkIn: string
  checkOut: string
  adults: number
  children: number
  roomType: string
  firstName: string
  lastName: string
  email: string
  phone: string
  specialRequests: string
}

export function BookingModal({ destination, open, onOpenChange }: BookingModalProps) {
  const [step, setStep] = useState<Step>(1)
  const [confirmed, setConfirmed] = useState(false)
  const [form, setForm] = useState<BookingFormData>({
    checkIn: "",
    checkOut: "",
    adults: 2,
    children: 0,
    roomType: "standard",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  })

  const totalGuests = form.adults + form.children
  const nights = form.checkIn && form.checkOut
    ? Math.max(
        1,
        Math.round(
          (new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 7
  const subtotal = destination ? destination.price * totalGuests : 0
  const taxes = Math.round(subtotal * 0.12)
  const total = subtotal + taxes

  const handleNext = () => {
    if (step < 3) setStep((s) => (s + 1) as Step)
    else setConfirmed(true)
  }

  const handleBack = () => {
    if (step > 1) setStep((s) => (s - 1) as Step)
  }

  const handleClose = () => {
    onOpenChange(false)
    setTimeout(() => {
      setStep(1)
      setConfirmed(false)
    }, 300)
  }

  if (!destination) return null

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className={cn(
          "p-0 gap-0 rounded-2xl overflow-hidden border-0 ring-0",
          "w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] sm:max-w-3xl",
          "max-h-[90dvh]",
        )}
        aria-describedby="booking-modal-desc"
      >
        <DialogTitle className="sr-only">
          Book {destination.name} — {destination.country}
        </DialogTitle>
        <p id="booking-modal-desc" className="sr-only">
          Multi-step booking form for {destination.name}
        </p>

        {confirmed ? (
          <ConfirmationView destination={destination} total={total} nights={nights} onClose={handleClose} />
        ) : (
          <div className="flex flex-col md:flex-row max-h-[calc(100vh-4rem)]">
            {/* Sidebar — image panel */}
            <div className="relative md:w-64 lg:w-72 shrink-0 h-48 md:h-auto">
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 288px"
              />
              {/* Mobile: gradient bottom. Desktop: gradient right edge */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 md:bg-gradient-to-t md:from-black/90 md:via-black/50 md:to-black/20" />

              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p className="text-white/60 text-[10px] font-semibold uppercase tracking-widest mb-1">
                  {destination.country}
                </p>
                <h2 className="font-serif text-white text-xl font-bold leading-snug">
                  {destination.name}
                </h2>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span className="text-white/80 text-xs">
                    {destination.rating} · {destination.reviewCount.toLocaleString()} reviews
                  </span>
                </div>

                {/* Meta — hidden on mobile to save space */}
                <div className="hidden md:block mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Clock className="size-3 shrink-0" aria-hidden="true" />
                    {destination.duration}
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    {destination.country}
                  </div>
                </div>

                {/* Price summary */}
                <div className="mt-4 pt-4 border-t border-white/15">
                  <div className="flex justify-between text-white/60 text-xs mb-1">
                    <span>
                      ${destination.price.toLocaleString()} × {totalGuests}{" "}
                      {totalGuests === 1 ? "person" : "people"}
                    </span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-white/60 text-xs mb-2">
                    <span>Taxes & fees (12%)</span>
                    <span>${taxes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-sm">
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main form area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
              {/* Steps header */}
              <div className="flex items-center gap-1 px-5 pt-5 pb-4 border-b border-border shrink-0">
                {STEPS.map((s, idx) => (
                  <div key={s.id} className="flex items-center gap-1.5">
                    <div
                      className={cn(
                        "flex items-center justify-center size-7 rounded-full text-xs font-bold border-2 transition-all shrink-0",
                        step > s.id
                          ? "bg-primary border-primary text-primary-foreground"
                          : step === s.id
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-muted border-border text-muted-foreground"
                      )}
                      aria-current={step === s.id ? "step" : undefined}
                    >
                      {step > s.id ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        s.id
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium whitespace-nowrap",
                        step === s.id ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {s.label}
                    </span>
                    {idx < STEPS.length - 1 && (
                      <ChevronRight
                        className="size-3 text-muted-foreground mx-1 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Scrollable form content */}
              <div className="flex-1 overflow-y-auto px-5 py-5">
                {step === 1 && <TripDetailsStep form={form} setForm={setForm} />}
                {step === 2 && <TravellersStep form={form} setForm={setForm} />}
                {step === 3 && (
                  <ReviewStep
                    form={form}
                    destination={destination}
                    total={total}
                    nights={nights}
                  />
                )}
              </div>

              {/* Footer actions */}
              <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-3 shrink-0 bg-background">
                {step > 1 ? (
                  <Button variant="outline" onClick={handleBack} className="rounded-xl">
                    Back
                  </Button>
                ) : (
                  <div />
                )}
                <Button
                  onClick={handleNext}
                  className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground px-7"
                >
                  {step === 3 ? (
                    <>
                      <CreditCard className="size-4" data-icon="inline-start" aria-hidden="true" />
                      Confirm & Pay
                    </>
                  ) : (
                    <>
                      Continue
                      <ChevronRight className="size-4" data-icon="inline-end" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ─── Step 1: Trip Details ─── */
function TripDetailsStep({
  form,
  setForm,
}: {
  form: BookingFormData
  setForm: React.Dispatch<React.SetStateAction<BookingFormData>>
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-xl font-bold text-foreground">Trip Details</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="book-checkin" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Check-in Date
          </label>
          <input
            id="book-checkin"
            type="date"
            value={form.checkIn}
            onChange={(e) => setForm((f) => ({ ...f, checkIn: e.target.value }))}
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label htmlFor="book-checkout" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Check-out Date
          </label>
          <input
            id="book-checkout"
            type="date"
            value={form.checkOut}
            onChange={(e) => setForm((f) => ({ ...f, checkOut: e.target.value }))}
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>
      <div>
        <label htmlFor="book-room" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Room Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Room type">
          {[
            { value: "standard", label: "Standard", desc: "Comfortable room" },
            { value: "deluxe", label: "Deluxe", desc: "Premium amenities" },
            { value: "suite", label: "Suite", desc: "Maximum luxury" },
          ].map((room) => (
            <button
              key={room.value}
              role="radio"
              aria-checked={form.roomType === room.value}
              onClick={() => setForm((f) => ({ ...f, roomType: room.value }))}
              className={cn(
                "p-3.5 rounded-xl border-2 text-left transition-all",
                form.roomType === room.value
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40"
              )}
            >
              <div className="font-semibold text-sm text-foreground">{room.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{room.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Step 2: Travellers ─── */
function TravellersStep({
  form,
  setForm,
}: {
  form: BookingFormData
  setForm: React.Dispatch<React.SetStateAction<BookingFormData>>
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-xl font-bold text-foreground">Traveller Information</h3>

      {/* Guest count */}
      <div className="grid grid-cols-2 gap-4">
        {(["adults", "children"] as const).map((type) => (
          <div key={type}>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              {type === "adults" ? "Adults" : "Children"}
            </label>
            <div className="flex items-center gap-3 border border-input rounded-xl px-3.5 py-2">
              <button
                onClick={() => setForm((f) => ({ ...f, [type]: Math.max(type === "adults" ? 1 : 0, f[type] - 1) }))}
                className="size-7 flex items-center justify-center rounded-full bg-muted hover:bg-secondary transition-colors text-foreground font-bold"
                aria-label={`Decrease ${type}`}
              >
                -
              </button>
              <span className="flex-1 text-center font-semibold text-foreground">{form[type]}</span>
              <button
                onClick={() => setForm((f) => ({ ...f, [type]: Math.min(10, f[type] + 1) }))}
                className="size-7 flex items-center justify-center rounded-full bg-muted hover:bg-secondary transition-colors text-foreground font-bold"
                aria-label={`Increase ${type}`}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Contact info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="book-fname" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            First Name
          </label>
          <input
            id="book-fname"
            type="text"
            value={form.firstName}
            onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
            placeholder="Jane"
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label htmlFor="book-lname" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Last Name
          </label>
          <input
            id="book-lname"
            type="text"
            value={form.lastName}
            onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
            placeholder="Doe"
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label htmlFor="book-email" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Email Address
          </label>
          <input
            id="book-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="jane@example.com"
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label htmlFor="book-phone" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            id="book-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="+1 555 000 0000"
            className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>
      <div>
        <label htmlFor="book-special" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
          Special Requests <span className="text-muted-foreground/50 normal-case font-normal">(optional)</span>
        </label>
        <textarea
          id="book-special"
          rows={3}
          value={form.specialRequests}
          onChange={(e) => setForm((f) => ({ ...f, specialRequests: e.target.value }))}
          placeholder="Dietary requirements, accessibility needs, room preferences…"
          className="w-full border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none transition-all"
        />
      </div>
    </div>
  )
}

/* ─── Step 3: Review ─── */
function ReviewStep({
  form,
  destination,
  total,
  nights,
}: {
  form: BookingFormData
  destination: Destination
  total: number
  nights: number
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-xl font-bold text-foreground">Review Your Booking</h3>
      <div className="bg-muted/60 rounded-xl p-4 space-y-3 text-sm">
        {[
          { label: "Destination", value: `${destination.name}, ${destination.country}` },
          { label: "Duration", value: `${nights} nights` },
          { label: "Room Type", value: form.roomType.charAt(0).toUpperCase() + form.roomType.slice(1) },
          { label: "Travellers", value: `${form.adults} Adult${form.adults !== 1 ? "s" : ""}${form.children > 0 ? `, ${form.children} Child${form.children !== 1 ? "ren" : ""}` : ""}` },
          { label: "Lead Name", value: `${form.firstName} ${form.lastName}`.trim() || "—" },
          { label: "Email", value: form.email || "—" },
          { label: "Total Payable", value: `$${total.toLocaleString()}`, highlight: true },
        ].map(({ label, value, highlight }) => (
          <div key={label} className="flex justify-between gap-4">
            <span className="text-muted-foreground">{label}</span>
            <span className={cn("font-medium text-right", highlight && "text-primary font-bold text-base")}>{value}</span>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4">
        <Shield className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
          Your booking is protected by our <strong>Verified Travel Guarantee</strong>. Free cancellation up to 48 hours before departure. Your payment is secured with bank-grade encryption.
        </p>
      </div>
    </div>
  )
}

/* ─── Confirmation View ─── */
function ConfirmationView({
  destination,
  total,
  nights,
  onClose,
}: {
  destination: Destination
  total: number
  nights: number
  onClose: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center min-h-[400px]">
      <div className="size-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-5">
        <Check className="size-8 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-3xl font-bold text-foreground mb-2">
        Booking Confirmed!
      </h2>
      <p className="text-muted-foreground max-w-sm leading-relaxed mb-1">
        Your trip to <strong className="text-foreground">{destination.name}</strong> is confirmed.
        A confirmation email with your itinerary will be sent shortly.
      </p>
      <p className="text-primary font-bold text-xl mt-4 font-serif">${total.toLocaleString()} Paid</p>
      <p className="text-muted-foreground/60 text-xs mt-1">{nights} nights · Ref: VYG-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
      <div className="flex gap-3 mt-8">
        <Button variant="outline" onClick={onClose} className="rounded-xl px-6">
          Close
        </Button>
        <Button className="rounded-xl px-6 bg-primary hover:bg-ocean-dark text-primary-foreground">
          View Itinerary
        </Button>
      </div>
    </div>
  )
}
