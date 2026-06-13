import Image from "next/image"
import { Globe, Award, Heart, Users } from "lucide-react"

export default function AboutPage() {
  const team = [
    {
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      bio: "World traveler with 20+ years of luxury travel experience.",
    },
    {
      name: "James Chen",
      role: "Head of Destinations",
      bio: "Expert curator who personally visits every destination we offer.",
    },
    {
      name: "Emma Rodriguez",
      role: "Customer Experience Lead",
      bio: "Dedicated to ensuring every traveler has an unforgettable experience.",
    },
    {
      name: "Michael Thompson",
      role: "Head of Operations",
      bio: "Ensures seamless coordination from booking to return.",
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Our Story</p>
            <h1 className="font-serif text-5xl font-bold text-foreground mb-4">About Voyager</h1>
            <p className="text-muted-foreground text-lg max-w-3xl">
              Founded in 2012, Voyager crafts elevated travel experiences that balance luxury,
              authenticity and sustainability. We design journeys that linger in memory long after you return.
            </p>
            <div className="mt-6 flex gap-4">
              <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-3">
                <Award className="size-5 text-ocean" />
                <div>
                  <div className="text-sm font-semibold">Premium Curation</div>
                  <div className="text-xs text-muted-foreground">Handpicked stays & experiences</div>
                </div>
              </div>
              <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-3">
                <Globe className="size-5 text-ocean" />
                <div>
                  <div className="text-sm font-semibold">Global Reach</div>
                  <div className="text-xs text-muted-foreground">Local teams in 18 countries</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl glass-panel">
            <Image src="/images/hero-bg.png" alt="Voyager — travel" width={1000} height={700} className="object-cover" />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-secondary/40 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                Our Mission
              </h3>
              <p className="text-muted-foreground">
                To create personalized, seamless travel experiences that inspire, delight, and enrich the lives of our travelers.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                Our Vision
              </h3>
              <p className="text-muted-foreground">
                To be the world's most trusted premium travel platform, known for exceptional curation and unparalleled customer care.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                Our Values
              </h3>
              <p className="text-muted-foreground">
                Authenticity, Excellence, Sustainability, and a genuine commitment to our travelers' happiness and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground">
            Passionate travel experts dedicated to crafting your perfect journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="border border-border rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 glass-panel">
                <div className="w-20 h-20 bg-gradient-to-r from-ocean to-ocean-light rounded-full mx-auto mb-4 flex items-center justify-center text-white font-semibold text-lg">
                  {member.name.split(" ").map(n => n[0]).slice(0,2).join("")}
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            ))}
        </div>
      </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel rounded-2xl p-6 text-center">
              <Heart className="size-6 text-ocean mx-auto mb-3" />
              <h4 className="font-serif font-bold text-lg">Sustainable Travel</h4>
              <p className="text-muted-foreground text-sm">We partner with eco-conscious lodges and support local communities.</p>
            </div>
            <div className="glass-panel rounded-2xl p-6 text-center">
              <Users className="size-6 text-ocean mx-auto mb-3" />
              <h4 className="font-serif font-bold text-lg">Personalized Service</h4>
              <p className="text-muted-foreground text-sm">Dedicated travel concierges for every booking.</p>
            </div>
            <div className="glass-panel rounded-2xl p-6 text-center">
              <Globe className="size-6 text-ocean mx-auto mb-3" />
              <h4 className="font-serif font-bold text-lg">Local Expertise</h4>
              <p className="text-muted-foreground text-sm">On-the-ground teams ensure authentic experiences.</p>
            </div>
          </div>
        </section>
    </main>
  )
}
