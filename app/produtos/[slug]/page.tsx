import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Download } from "lucide-react"

const products: Record<string, {
  title: string
  description: string
  image: string
  features: string[]
  specs: { label: string; value: string }[]
  items: { name: string; description: string }[]
}> = {
  "hvof": {
    title: "Sistemas HVOF",
    description: "Equipamentos de aspersão de alta velocidade para revestimentos de máxima performance e mínima porosidade.",
    image: "/images/machinery-1.jpg",
    features: [
      "Alta velocidade de partículas (500-800 m/s)",
      "Revestimentos extremamente densos",
      "Baixa porosidade (<1%)",
      "Excelente aderência (>70 MPa)",
      "Mínima oxidação do material",
    ],
    specs: [
      { label: "Velocidade de partícula", value: "500-800 m/s" },
      { label: "Temperatura de chama", value: "2500-3000°C" },
      { label: "Taxa de deposição", value: "4-8 kg/h" },
      { label: "Espessura típica", value: "0.1-0.5 mm" },
    ],
    items: [
      { name: "JP-5000", description: "Sistema de alta performance para aplicações críticas" },
      { name: "JP-8000", description: "Versão avançada com maior taxa de deposição" },
      { name: "Diamond Jet", description: "Sistema compacto para manutenção" },
      { name: "Woka Jet", description: "Solução econômica para produção" },
    ],
  },
  "plasma": {
    title: "Plasma Spray",
    description: "Sistemas de aspersão térmica por plasma para aplicações de alta temperatura e materiais cerâmicos.",
    image: "/images/machinery-2.jpg",
    features: [
      "Temperatura extremamente alta (10.000-15.000°C)",
      "Ideal para materiais cerâmicos",
      "Excelente para barreiras térmicas",
      "Alta versatilidade de materiais",
      "Controle preciso de parâmetros",
    ],
    specs: [
      { label: "Temperatura do plasma", value: "10.000-15.000°C" },
      { label: "Potência", value: "40-80 kW" },
      { label: "Taxa de deposição", value: "2-6 kg/h" },
      { label: "Espessura típica", value: "0.1-2 mm" },
    ],
    items: [
      { name: "TriplexPro", description: "Tocha de três catodos para máxima estabilidade" },
      { name: "SinplexPro", description: "Sistema de alto desempenho single cathode" },
      { name: "F4-MB", description: "Clássico sistema de plasma spray" },
      { name: "9MB", description: "Sistema robusto para produção industrial" },
    ],
  },
  "arc-spray": {
    title: "Arc Spray",
    description: "Equipamentos de arco elétrico para metalização industrial com excelente custo-benefício.",
    image: "/images/machinery-3.jpg",
    features: [
      "Custo-benefício otimizado",
      "Alta taxa de deposição",
      "Operação simples",
      "Manutenção reduzida",
      "Versatilidade de materiais",
    ],
    specs: [
      { label: "Corrente", value: "100-400 A" },
      { label: "Tensão", value: "20-40 V" },
      { label: "Taxa de deposição", value: "5-15 kg/h" },
      { label: "Espessura", value: "0.1-10 mm" },
    ],
    items: [
      { name: "Smart Arc", description: "Sistema inteligente com controle digital" },
      { name: "OSU", description: "Unidade de aspersão por arco portátil" },
      { name: "EuTronic Arc", description: "Sistema automatizado de alta produção" },
      { name: "Wire Systems", description: "Alimentadores de arame de precisão" },
    ],
  },
  "consumiveis": {
    title: "Consumíveis",
    description: "Arames, pós e materiais de alta qualidade para todos os processos de aspersão térmica.",
    image: "/images/hero-industrial.jpg",
    features: [
      "Qualidade certificada",
      "Rastreabilidade completa",
      "Estoque estratégico",
      "Entrega rápida",
      "Suporte técnico",
    ],
    specs: [
      { label: "Tipos de pós", value: "Metálicos e Cerâmicos" },
      { label: "Diâmetros de arame", value: "1.6 - 4.8 mm" },
      { label: "Granulometria de pós", value: "5 - 106 µm" },
      { label: "Certificações", value: "ISO 9001" },
    ],
    items: [
      { name: "Pós Metálicos", description: "WC-Co, NiCr, Stellite e outras ligas" },
      { name: "Pós Cerâmicos", description: "Al2O3, ZrO2, Cr2O3 e compostos" },
      { name: "Arames", description: "Aço, Zinco, Alumínio e ligas especiais" },
      { name: "Varetas", description: "Para aspersão por chama e soldagem" },
    ],
  },
  "tochas": {
    title: "Tochas e Pistolas",
    description: "Equipamentos manuais e automatizados para aplicação de revestimentos de alta qualidade.",
    image: "/images/machinery-1.jpg",
    features: [
      "Design ergonômico",
      "Alta durabilidade",
      "Fácil manutenção",
      "Peças de reposição disponíveis",
      "Compatibilidade universal",
    ],
    specs: [
      { label: "Peso", value: "1.5 - 3.5 kg" },
      { label: "Comprimento", value: "300 - 500 mm" },
      { label: "Refrigeração", value: "Água ou ar" },
      { label: "Vida útil", value: "> 500 horas" },
    ],
    items: [
      { name: "Tochas HVOF", description: "Para sistemas JP-5000 e Diamond Jet" },
      { name: "Pistolas Plasma", description: "Compatíveis com TriplexPro e F4" },
      { name: "Tochas Arc Spray", description: "Para todos os sistemas de arco" },
      { name: "Acessórios", description: "Bicos, eletrodos e peças de desgaste" },
    ],
  },
  "alimentadores": {
    title: "Alimentadores",
    description: "Alimentadores de pó e arame para processos automatizados de aspersão térmica.",
    image: "/images/machinery-2.jpg",
    features: [
      "Alimentação precisa e constante",
      "Controle digital",
      "Fácil calibração",
      "Compatibilidade múltipla",
      "Baixa manutenção",
    ],
    specs: [
      { label: "Capacidade", value: "5 - 20 kg" },
      { label: "Taxa de alimentação", value: "10 - 200 g/min" },
      { label: "Precisão", value: "± 2%" },
      { label: "Pressão", value: "2 - 6 bar" },
    ],
    items: [
      { name: "Twin 120", description: "Alimentador duplo de alta capacidade" },
      { name: "Twin 150", description: "Versão premium com controle avançado" },
      { name: "Powder Feeders", description: "Linha completa de alimentadores de pó" },
      { name: "Wire Feeders", description: "Alimentadores de arame de precisão" },
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products[slug]
  if (!product) return { title: "Produto não encontrado" }
  
  return {
    title: `${product.title} | Comersul`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = products[slug]
  
  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title={product.title}
        subtitle={product.description}
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Produtos", href: "/produtos" },
          { label: product.title },
        ]}
      />

      {/* Product Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Características</h2>
              <ul className="space-y-3 mb-8">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-bold text-foreground mb-4">Especificações Técnicas</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="bg-secondary p-4 border border-border">
                    <p className="text-sm text-muted-foreground mb-1">{spec.label}</p>
                    <p className="font-semibold text-foreground">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link href="/contato">
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-5 w-5" />
                  Catálogo PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Items */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-foreground mb-8">Produtos Disponíveis</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.items.map((item) => (
              <Card key={item.name} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.name}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Precisa de Mais Informações?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Nossa equipe técnica está pronta para ajudar você a escolher a melhor solução.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white group">
            <Link href="/contato">
              Fale com um Especialista
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
