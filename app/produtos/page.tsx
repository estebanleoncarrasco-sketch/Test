import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Produtos | Comersul - Aspersão Térmica e Soldas Especiais",
  description: "Equipamentos e consumíveis de alta tecnologia para aspersão térmica e soldas especiais.",
}

const categories = [
  {
    title: "Sistemas HVOF",
    slug: "hvof",
    description: "Equipamentos de aspersão de alta velocidade para revestimentos de máxima performance",
    image: "/images/machinery-1.jpg",
    products: ["JP-5000", "JP-8000", "Diamond Jet", "Woka Jet"],
  },
  {
    title: "Plasma Spray",
    slug: "plasma",
    description: "Sistemas de aspersão térmica por plasma para aplicações de alta temperatura",
    image: "/images/machinery-2.jpg",
    products: ["TriplexPro", "SinplexPro", "F4-MB", "9MB"],
  },
  {
    title: "Arc Spray",
    slug: "arc-spray",
    description: "Equipamentos de arco elétrico para metalização industrial econômica",
    image: "/images/machinery-3.jpg",
    products: ["Smart Arc", "OSU", "EuTronic Arc", "Wire Systems"],
  },
  {
    title: "Consumíveis",
    slug: "consumiveis",
    description: "Arames, pós e materiais para todos os processos de aspersão térmica",
    image: "/images/hero-industrial.jpg",
    products: ["Pós Metálicos", "Pós Cerâmicos", "Arames", "Varetas"],
  },
  {
    title: "Tochas e Pistolas",
    slug: "tochas",
    description: "Equipamentos manuais e automatizados para aplicação de revestimentos",
    image: "/images/machinery-1.jpg",
    products: ["Tochas HVOF", "Pistolas Plasma", "Tochas Arc Spray", "Acessórios"],
  },
  {
    title: "Alimentadores",
    slug: "alimentadores",
    description: "Alimentadores de pó e arame para processos automatizados",
    image: "/images/machinery-2.jpg",
    products: ["Twin 120", "Twin 150", "Powder Feeders", "Wire Feeders"],
  },
]

export default function ProdutosPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Nossos Produtos"
        subtitle="Equipamentos e consumíveis de alta tecnologia para aspersão térmica e soldas especiais"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Produtos" },
        ]}
      />

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link key={category.slug} href={`/produtos/${category.slug}`} className="group">
                <Card className="overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 h-full">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {category.products.slice(0, 3).map((product) => (
                        <span 
                          key={product}
                          className="text-xs px-2 py-1 bg-secondary text-secondary-foreground"
                        >
                          {product}
                        </span>
                      ))}
                      {category.products.length > 3 && (
                        <span className="text-xs px-2 py-1 bg-secondary text-muted-foreground">
                          +{category.products.length - 3} mais
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                      Ver produtos
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              Nossas Representadas
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mt-2">
              Trabalhamos com as Melhores Marcas
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {["OERLIKON METCO", "CASTOLIN", "THERMION", "SAINT-GOBAIN", "KENNAMETAL", "PRAXAIR"].map((partner) => (
              <div 
                key={partner}
                className="flex items-center justify-center h-16 px-4 bg-background border border-border hover:border-primary/30 transition-colors"
              >
                <span className="text-xs font-bold text-muted-foreground tracking-wider">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
