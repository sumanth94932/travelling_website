export default function PackagesPage() {
  const packages = [
    {
      id: 1,
      name: "Luxury Escapes",
      description: "Experience pure indulgence with 5-star accommodations and personalized service.",
      features: ["5-star hotels", "Private guides", "Gourmet dining", "Spa treatments"],
      price: "from $5,000",
    },
    {
      id: 2,
      name: "Adventure Tours",
      description: "For the thrill-seekers ready to explore nature's most exciting destinations.",
      features: ["Hiking expeditions", "Water sports", "Wildlife encounters", "Expert guides"],
      price: "from $2,500",
    },
    {
      id: 3,
      name: "Cultural Journeys",
      description: "Immerse yourself in the rich heritage and traditions of iconic destinations.",
      features: ["Local guides", "Museum access", "Cultural workshops", "Authentic cuisine"],
      price: "from $1,800",
    },
    {
      id: 4,
      name: "Beach & Island",
      description: "Relax on pristine beaches and explore tropical island paradises.",
      features: ["Beachfront resorts", "Island hopping", "Water activities", "Sunset cruises"],
      price: "from $2,000",
    },
    {
      id: 5,
      name: "Honeymoon Packages",
      description: "Create unforgettable romantic moments on your special journey.",
      features: ["Private villas", "Sunset dinners", "Couple spa", "Romantic excursions"],
      price: "from $4,000",
    },
    {
      id: 6,
      name: "Group Travel",
      description: "Perfect for friends and family looking to travel together with group discounts.",
      features: ["Group rates", "Coordinated activities", "Team building", "Flexible dates"],
      price: "from $1,500",
    },
  ]

  return (
    <main className="pt-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Our Offerings
          </p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">
            Travel Packages
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Curated travel experiences designed for every type of traveler. Choose the package that matches your travel style.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="border border-border rounded-2xl p-8 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                {pkg.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>

              <ul className="space-y-2 mb-6">
                {pkg.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <span className="text-primary">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-foreground">
                  {pkg.price}
                </span>
                <button className="bg-primary hover:bg-ocean-dark text-primary-foreground px-4 py-2 rounded-lg transition-colors duration-200">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
