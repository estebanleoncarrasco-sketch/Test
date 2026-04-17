import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Processos | Comersul - Aspersão Térmica e Soldas Especiais",
  description: "Conheça nossos processos de aspersão térmica, brasagem, soldagem e hardfacing.",
}

const processos = [
  {
    title: "Aspersão Térmica",
    slug: "aspersao-termica",
    description: "São processos onde materiais metálicos ou não-metálicos, finamente divididos, são aspergidos em uma condição fundida ou semifundida sobre um substrato preparado, formando assim, um depósito aspergido.",
    image: "/images/hero-industrial.jpg",
    features: ["HVOF", "Plasma Spray", "Arc Spray", "Flame Spray"],
  },
  {
    title: "Brasagem",
    slug: "brasagem",
    description: "Brasagem é um processo de união de metais através do aquecimento abaixo da temperatura de fusão dos mesmos, adicionando-se uma liga de solda com temperatura de fusão inferior.",
    image: "/images/machinery-1.jpg",
    features: ["Vacuum Brazing", "Induction Brazing", "Torch Brazing", "Furnace Brazing"],
  },
  {
    title: "Soldagem",
    slug: "soldagem",
    description: "Dos materiais que importamos e mantemos estoque, algumas ligas são classificadas como soldas especiais, destinadas a aplicações críticas em ambientes extremos.",
    image: "/images/machinery-2.jpg",
    features: ["TIG", "MIG/MAG", "Submerged Arc", "Laser Welding"],
  },
  {
    title: "Hardfacing",
    slug: "hardfacing",
    description: "Aplicação de ligas especiais de alta dureza sobre superfícies sujeitas a desgaste severo, aumentando significativamente a vida útil dos componentes.",
    image: "/images/machinery-3.jpg",
    features: ["Stellite", "Colmonoy", "Carbide", "Custom Alloys"],
  },
]

export default function ProcessosPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Nossos Processos"
        subtitle="Tecnologias avançadas em tratamento e recuperação de superfícies"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Processos" },
        ]}
      />

      {/* Processos Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {processos.map((processo) => (
              <Link key={processo.slug} href={`/processos/${processo.slug}`} className="group">
                <Card className="overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 h-full">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={processo.image}
                      alt={processo.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-2">{processo.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {processo.features.map((feature) => (
                          <span 
                            key={feature}
                            className="text-xs px-2 py-1 bg-white/20 text-white backdrop-blur-sm"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4">{processo.description}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                      Saiba mais
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
