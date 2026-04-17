"use client"

const partners = [
  { name: "Oerlikon Metco", logo: "OERLIKON METCO" },
  { name: "Castolin Eutectic", logo: "CASTOLIN EUTECTIC" },
  { name: "Thermion", logo: "THERMION" },
  { name: "Saint-Gobain", logo: "SAINT-GOBAIN" },
  { name: "Kennametal", logo: "KENNAMETAL" },
  { name: "Praxair", logo: "PRAXAIR" },
]

export function Partners() {
  return (
    <section className="py-16 md:py-20 bg-secondary/50 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Nossas Representadas
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-foreground mt-2">
            Parceiros com Tecnologia de Ponta
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div 
              key={partner.name}
              className="flex items-center justify-center h-20 px-6 bg-background border border-border hover:border-primary/30 hover:shadow-lg transition-all grayscale hover:grayscale-0"
            >
              <span className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors tracking-wider">
                {partner.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
