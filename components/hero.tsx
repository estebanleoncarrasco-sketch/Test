"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-industrial.jpg"
          alt="Thermal spray process"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent" />
      </div>

      {/* Diagonal Geometric Overlay */}
      <div className="absolute inset-0 z-[1]">
        {/* Main diagonal */}
        <div 
          className="absolute top-0 right-0 w-[60%] h-full bg-primary/30"
          style={{
            clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)"
          }}
        />
        {/* Secondary diagonal line */}
        <div 
          className="absolute top-0 right-[20%] w-[4px] h-full bg-accent/60 hidden lg:block"
          style={{
            transform: "skewX(-15deg)"
          }}
        />
        {/* Tertiary accent */}
        <div 
          className="absolute bottom-0 left-0 w-full h-[4px] bg-accent"
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-[2] opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 mb-6 border-l-4 border-accent">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium tracking-wider uppercase">
              Líder Global em Tecnologia
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
            <span className="block">Soluções em</span>
            <span className="block text-accent">Aspersão Térmica</span>
            <span className="block">& Soldas Especiais</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/80 max-w-xl mb-10 leading-relaxed">
            Há mais de 30 anos desenvolvendo tecnologia de ponta em revestimentos 
            e proteção de superfícies para a indústria global.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-base font-semibold group"
            >
              <Link href="/contato">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-base font-semibold bg-white/5 backdrop-blur-sm"
            >
              <Link href="/servicos">
                Nossos Serviços
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 md:gap-12 mt-16 pt-8 border-t border-white/20">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">30+</div>
              <div className="text-white/60 text-sm mt-1">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">500+</div>
              <div className="text-white/60 text-sm mt-1">Projetos Realizados</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">15+</div>
              <div className="text-white/60 text-sm mt-1">Países Atendidos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
