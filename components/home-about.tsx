"use client"

import Link from "next/link"
import { ArrowRight, Globe, Users, Award, Building } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Award, value: "30+", label: "Anos de Experiência" },
  { icon: Globe, value: "15+", label: "Países Atendidos" },
  { icon: Users, value: "150+", label: "Profissionais" },
  { icon: Building, value: "500+", label: "Projetos Realizados" },
]

export function HomeAbout() {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      <div 
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(243,146,0,0.1) 0%, transparent 50%)'
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-wider uppercase">
                Sobre a Comersul
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Parceiro Estratégico para a{" "}
              <span className="text-accent">Indústria Global</span>
            </h2>
            <div className="space-y-4 text-primary-foreground/80 mb-8">
              <p className="leading-relaxed">
                A Comersul é uma empresa de representação comercial, sediada na cidade de São Paulo, 
                que desde 1994 se dedica a desenvolver parcerias internacionais que abasteçam o 
                mercado de tratamento e recuperação de superfícies.
              </p>
              <p className="leading-relaxed">
                Atuamos em todo o território nacional e em países da América do Sul mantendo 
                níveis estratégicos de estoque para venda imediata de diversos consumíveis para 
                Metalização por Aspersão Térmica, Brasagem, Hardfacing e Soldas Especiais.
              </p>
            </div>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white group">
              <Link href="/empresa">
                Conheça nossa história
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div 
                key={stat.label}
                className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-accent/30 transition-colors"
              >
                <stat.icon className="w-8 h-8 text-accent mb-4" />
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
