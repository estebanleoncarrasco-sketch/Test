import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Hardfacing | Comersul",
  description: "Revestimentos de proteção contra desgaste com ligas de alta dureza.",
}

const alloys = [
  {
    title: "Stellite",
    hardness: "38-55 HRC",
    description: "Ligas de cobalto-cromo para alta resistência ao desgaste e corrosão.",
    applications: ["Válvulas", "Assentos", "Componentes de turbinas"],
  },
  {
    title: "Colmonoy",
    hardness: "40-62 HRC",
    description: "Ligas de níquel-boro para desgaste severo e ambientes corrosivos.",
    applications: ["Extrusoras", "Parafusos", "Matrizes"],
  },
  {
    title: "Carboneto de Tungstênio",
    hardness: "55-65 HRC",
    description: "Máxima resistência à abrasão em ambientes extremos.",
    applications: ["Mineração", "Dragagem", "Britagem"],
  },
  {
    title: "Ligas Custom",
    hardness: "Variável",
    description: "Desenvolvidas especificamente para cada aplicação.",
    applications: ["Aplicações especiais", "Projetos customizados"],
  },
]

const benefits = [
  "Aumento de 200-400% na vida útil",
  "Redução de custos de manutenção",
  "Recuperação de peças desgastadas",
  "Proteção contra abrasão severa",
  "Resistência ao impacto",
  "Aplicação in-situ disponível",
]

export default function HardfacingPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Hardfacing"
        subtitle="Revestimentos de proteção contra desgaste com ligas de alta dureza"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Processos", href: "/processos" },
          { label: "Hardfacing" },
        ]}
      />

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              O que é <span className="text-primary">Hardfacing</span>?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Hardfacing é a aplicação de ligas especiais de alta dureza sobre superfícies 
              sujeitas a desgaste severo, aumentando significativamente a vida útil dos 
              componentes e reduzindo custos de manutenção e paradas não programadas.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 p-4 bg-secondary border border-border">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Alloys Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {alloys.map((alloy) => (
              <Card key={alloy.title} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{alloy.title}</h3>
                    <span className="text-sm px-3 py-1 bg-accent/10 text-accent font-semibold">
                      {alloy.hardness}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-6">{alloy.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {alloy.applications.map((app) => (
                      <span 
                        key={app}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Precisa de Hardfacing?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Desenvolvemos a solução ideal para sua aplicação de desgaste.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white group">
            <Link href="/contato">
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
