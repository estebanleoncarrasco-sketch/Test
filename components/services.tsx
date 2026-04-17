"use client"

import Link from "next/link"
import { 
  Flame, 
  Zap, 
  Shield, 
  Settings, 
  Wrench, 
  Factory,
  ArrowRight
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Flame,
    title: "Aspersão Térmica",
    subtitle: "Thermal Spray",
    description: "Tecnologia avançada para aplicação de revestimentos protetores em superfícies metálicas, aumentando resistência ao desgaste e corrosão.",
    features: ["HVOF", "Plasma Spray", "Arc Spray", "Flame Spray"],
    href: "/processos/aspersao-termica",
  },
  {
    icon: Zap,
    title: "Brasagem",
    subtitle: "Brazing",
    description: "Processos de união de metais através do aquecimento controlado com ligas de alta performance.",
    features: ["Vacuum", "Induction", "Torch", "Furnace"],
    href: "/processos/brasagem",
  },
  {
    icon: Shield,
    title: "Soldagem",
    subtitle: "Special Welding",
    description: "Soldas especiais com ligas de alta tecnologia para aplicações críticas.",
    features: ["TIG", "MIG", "Submerged Arc", "Laser"],
    href: "/processos/soldagem",
  },
  {
    icon: Settings,
    title: "Hardfacing",
    subtitle: "Hard Coating",
    description: "Revestimentos de proteção contra desgaste com ligas de alta dureza.",
    features: ["Carbide", "Stellite", "Colmonoy", "Custom"],
    href: "/processos/hardfacing",
  },
  {
    icon: Wrench,
    title: "Assistência Técnica",
    subtitle: "Technical Support",
    description: "Suporte especializado para implementação e otimização de processos.",
    features: ["Treinamento", "Consultoria", "On-site", "Remoto"],
    href: "/servicos",
  },
  {
    icon: Factory,
    title: "Engenharia de Aplicação",
    subtitle: "Application Engineering",
    description: "Desenvolvimento de soluções customizadas para cada necessidade industrial.",
    features: ["P&D", "Projetos", "Testes", "Validação"],
    href: "/servicos",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-primary" />
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              Nossos Serviços
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Soluções Completas em{" "}
            <span className="text-primary">Engenharia de Superfícies</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Oferecemos uma gama completa de serviços especializados em aspersão térmica 
            e soldagem, atendendo às mais rigorosas especificações da indústria.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className={cn(
                "group relative overflow-hidden border-border/50 bg-card hover:shadow-xl transition-all duration-500",
                "hover:-translate-y-1 hover:border-primary/30"
              )}
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <CardContent className="p-8">
                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent/20 group-hover:bg-accent transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <span className="text-xs text-muted-foreground tracking-wider uppercase">
                    {service.subtitle}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span 
                      key={feature}
                      className="text-xs px-3 py-1 bg-secondary text-secondary-foreground border border-border"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <Link 
                  href={service.href}
                  className="inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors group/link"
                >
                  Saiba mais
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
