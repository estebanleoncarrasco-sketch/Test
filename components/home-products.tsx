"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const products = [
  {
    title: "Sistemas HVOF",
    description: "Equipamentos de alta velocidade para revestimentos de máxima performance",
    image: "/images/machinery-1.jpg",
    href: "/produtos/hvof",
  },
  {
    title: "Plasma Spray",
    description: "Tecnologia de plasma para aplicações de alta temperatura",
    image: "/images/machinery-2.jpg",
    href: "/produtos/plasma",
  },
  {
    title: "Arc Spray",
    description: "Sistemas de arco elétrico para metalização industrial",
    image: "/images/machinery-3.jpg",
    href: "/produtos/arc-spray",
  },
]

export function HomeProducts() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Produtos
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Equipamentos de{" "}
              <span className="text-primary">Alta Tecnologia</span>
            </h2>
          </div>
          <Button asChild variant="outline" className="w-fit group">
            <Link href="/produtos">
              Ver todos os produtos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link key={product.title} href={product.href} className="group">
              <Card className="overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{product.title}</h3>
                    <p className="text-white/80 text-sm">{product.description}</p>
                  </div>
                </div>
                <CardContent className="p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">Ver detalhes</span>
                  <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
