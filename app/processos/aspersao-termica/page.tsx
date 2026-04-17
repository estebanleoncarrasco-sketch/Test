import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Aspersão Térmica | Comersul",
  description: "Processos de aspersão térmica para revestimentos de alta performance em superfícies metálicas.",
}

const techniques = [
  {
    title: "HVOF - High Velocity Oxy-Fuel",
    description: "Processo de alta velocidade que produz revestimentos extremamente densos e com baixa porosidade.",
    features: [
      "Velocidade de partícula: 500-800 m/s",
      "Temperatura: 2500-3000°C",
      "Porosidade: <1%",
      "Aderência: >70 MPa",
    ],
    applications: ["Componentes aeronáuticos", "Indústria de papel", "Petróleo e gás"],
  },
  {
    title: "Plasma Spray",
    description: "Utiliza plasma para fundir e projetar partículas, ideal para materiais cerâmicos e metálicos.",
    features: [
      "Temperatura: 10.000-15.000°C",
      "Materiais: Cerâmicos e metálicos",
      "Espessura: 0.1-5mm",
      "Aplicação automatizada",
    ],
    applications: ["Barreiras térmicas", "Isolamento elétrico", "Resistência química"],
  },
  {
    title: "Arc Spray",
    description: "Processo econômico que utiliza arco elétrico para fundir arames metálicos.",
    features: [
      "Custo-benefício otimizado",
      "Alta taxa de deposição",
      "Espessuras: 0.1-10mm",
      "Materiais diversos",
    ],
    applications: ["Proteção anticorrosiva", "Recuperação dimensional", "Grandes superfícies"],
  },
  {
    title: "Flame Spray",
    description: "Processo versátil utilizando chama oxi-combustível para aplicação de revestimentos.",
    features: [
      "Operação simples",
      "Portabilidade",
      "Baixo investimento",
      "Manutenção fácil",
    ],
    applications: ["Manutenção em campo", "Pequenas áreas", "Reparos emergenciais"],
  },
]

const benefits = [
  "Aumento da vida útil dos componentes",
  "Proteção contra desgaste e corrosão",
  "Recuperação dimensional de peças",
  "Isolamento térmico e elétrico",
  "Propriedades especiais de superfície",
  "Redução de custos de manutenção",
]

export default function AspersaoTermicaPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Aspersão Térmica"
        subtitle="Tecnologia avançada para revestimentos de alta performance"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Processos", href: "/processos" },
          { label: "Aspersão Térmica" },
        ]}
      />

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[2px] bg-primary" />
                <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                  O Processo
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                O que é{" "}
                <span className="text-primary">Aspersão Térmica?</span>
              </h2>
              <div className="space-y-4 text-muted-foreground mb-8">
                <p className="leading-relaxed">
                  São processos onde materiais metálicos ou não-metálicos, finamente divididos, 
                  são aspergidos em uma condição fundida ou semifundida sobre um substrato 
                  preparado, formando assim, um depósito aspergido.
                </p>
                <p className="leading-relaxed">
                  A aspersão térmica permite aplicar revestimentos com propriedades específicas 
                  como resistência ao desgaste, corrosão, alta temperatura, condutividade 
                  elétrica ou isolamento térmico.
                </p>
              </div>
              
              {/* Benefits */}
              <div className="grid grid-cols-2 gap-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/hero-industrial.jpg"
                alt="Aspersão Térmica em processo"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Techniques */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Técnicas
              </span>
              <div className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Processos de Aspersão Térmica
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {techniques.map((technique) => (
              <Card key={technique.title} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-3">{technique.title}</h3>
                  <p className="text-muted-foreground mb-6">{technique.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Características:</h4>
                    <ul className="space-y-2">
                      {technique.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Aplicações:</h4>
                    <div className="flex flex-wrap gap-2">
                      {technique.applications.map((app) => (
                        <span 
                          key={app}
                          className="text-xs px-3 py-1 bg-primary/10 text-primary"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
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
            Precisa de Aspersão Térmica?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Nossa equipe técnica pode ajudar você a encontrar a solução ideal 
            para sua aplicação específica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white group">
              <Link href="/contato">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
              <Link href="/produtos">
                Ver Equipamentos
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
