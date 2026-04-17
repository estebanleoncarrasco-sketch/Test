import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Soldagem | Comersul",
  description: "Soldas especiais com ligas de alta tecnologia para aplicações críticas.",
}

const alloys = [
  {
    title: "Ligas de Níquel",
    description: "Excelente resistência à corrosão e alta temperatura.",
    applications: ["Petroquímica", "Energia", "Aeronáutica"],
  },
  {
    title: "Ligas de Cobalto",
    description: "Alta resistência ao desgaste e à oxidação.",
    applications: ["Válvulas", "Turbinas", "Ferramentas"],
  },
  {
    title: "Aços Inoxidáveis",
    description: "Resistência à corrosão em diversos ambientes.",
    applications: ["Alimentícia", "Farmacêutica", "Química"],
  },
  {
    title: "Ligas Especiais",
    description: "Desenvolvidas para aplicações específicas.",
    applications: ["Nuclear", "Aeroespacial", "Marítima"],
  },
]

const processes = [
  "TIG (GTAW)",
  "MIG/MAG (GMAW)",
  "Arco Submerso (SAW)",
  "Eletrodo Revestido (SMAW)",
  "Laser Welding",
  "Plasma Arc Welding",
]

export default function SoldagemPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Soldagem"
        subtitle="Soldas especiais com ligas de alta tecnologia para aplicações críticas"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Processos", href: "/processos" },
          { label: "Soldagem" },
        ]}
      />

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Soldas <span className="text-primary">Especiais</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Dos materiais que importamos e mantemos estoque, algumas ligas são 
                classificadas como soldas especiais, destinadas a aplicações críticas 
                em ambientes extremos onde a qualidade e confiabilidade são essenciais.
              </p>
              
              <h3 className="text-lg font-bold text-foreground mb-4">Processos Disponíveis:</h3>
              <div className="grid grid-cols-2 gap-3">
                {processes.map((process) => (
                  <div key={process} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{process}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alloys Grid */}
            <div className="grid gap-4">
              {alloys.map((alloy) => (
                <Card key={alloy.title} className="border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-foreground mb-2">{alloy.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{alloy.description}</p>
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
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Precisa de Soldas Especiais?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Temos estoque estratégico de diversas ligas para pronta entrega.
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
