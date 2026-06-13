"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import Image from "next/image"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Have questions? Our travel experts are here to help. Reach out to us and we'll
            respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="grid grid-cols-1 gap-6">
            <div className="glass-panel border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <MapPin className="size-8 text-ocean" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1">Address</h3>
                  <p className="text-muted-foreground text-sm">12 Mayfair Row<br />London W1K 5TH<br />United Kingdom</p>
                </div>
              </div>
            </div>

            <div className="glass-panel border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <Phone className="size-8 text-ocean" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1">Phone</h3>
                  <p className="text-muted-foreground text-sm">+1 (888) 900-VOYAGER<br />+44 (0) 20 XXXX XXXX<br />Available 24/7</p>
                </div>
              </div>
            </div>

            <div className="glass-panel border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <Mail className="size-8 text-ocean" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1">Email</h3>
                  <p className="text-muted-foreground text-sm">hello@voyager.travel<br />support@voyager.travel<br />bookings@voyager.travel</p>
                </div>
              </div>
            </div>

            <div className="glass-panel border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <Clock className="size-8 text-ocean" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1">Hours</h3>
                  <p className="text-muted-foreground text-sm">Monday - Friday<br />9:00 AM - 6:00 PM (GMT)<br />24/7 Emergency Support</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://blogs-images.forbes.com/trevornace/files/2015/11/beautiful-places-world-1200x900.jpg"
              alt="Beautiful places"
              width={800}
              height={600}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="border border-border rounded-2xl p-8 bg-background/50">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Send us a Message
          </h2>

          {submitted && (
            <div className="glass-panel border border-border rounded-lg p-4 mb-6 text-center text-foreground">
              Thank you — your message has been received. We’ll reply within 24 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows={5}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-ocean-dark text-primary-foreground font-semibold py-3 rounded-lg transition-colors duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
