import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { 
  Award, 
  Globe, 
  Users, 
  Building,
  Target,
  Eye,
  Heart,
  CheckCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Empresa | Comersul - Aspersão Térmica e Soldas Especiais",
  description: "Conheça a Comersul, empresa líder em soluções de aspersão térmica e soldas especiais desde 1994.",
}

const stats = [
  { icon: Award, value: "30+", label: "Anos de Experiência" },
  { icon: Globe, value: "15+", label: "Países Atendidos" },
  { icon: Users, value: "150+", label: "Profissionais" },
  { icon: Building, value: "500+", label: "Projetos Realizados" },
]

const values = [
  {
    icon: Target,
    title: "Missão",
    description: "Oferecer soluções completas em aspersão térmica e soldas especiais, com produtos e equipamentos de altíssima qualidade, garantindo a satisfação total dos nossos clientes.",
  },
  {
    icon: Eye,
    title: "Visão",
    description: "Ser referência nacional e internacional em soluções de tratamento e recuperação de superfícies, reconhecida pela excelência técnica e compromisso com a inovação.",
  },
  {
    icon: Heart,
    title: "Valores",
    description: "Ética, qualidade, inovação, compromisso com o cliente, responsabilidade social e desenvolvimento sustentável guiam todas as nossas ações.",
  },
]

const certifications = [
  "ISO 9001:2015",
  "ISO 14001:2015",
  "OHSAS 18001",
  "AWS Certified",
]

const partners = [
  { name: "Oerlikon Metco", description: "Líder mundial em tecnologia de superfícies" },
  { name: "Castolin Eutectic", description: "Especialista em soluções de desgaste" },
  { name: "Thermion", description: "Equipamentos de aspersão térmica" },
  { name: "Saint-Gobain", description: "Materiais de alta performance" },
  { name: "Kennametal", description: "Ferramentas e soluções de desgaste" },
  { name: "Praxair", description: "Gases e materiais para aspersão" },
]

export default function EmpresaPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Sobre a Comersul"
        subtitle="Desde 1994 desenvolvendo parcerias internacionais para o mercado de tratamento e recuperação de superfícies"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Empresa" },
        ]}
      />

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[2px] bg-primary" />
                <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                  Nossa História
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Excelência em{" "}
                <span className="text-primary">Engenharia de Superfícies</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  A Comersul é uma empresa de representação comercial, sediada na cidade de São Paulo, 
                  que desde 1994 se dedica a desenvolver parcerias internacionais que abasteçam o 
                  mercado de tratamento e recuperação de superfícies com equipamentos e insumos de 
                  altíssima qualidade.
                </p>
                <p className="leading-relaxed">
                  Atuamos em todo o território nacional e em países da América do Sul mantendo 
                  níveis estratégicos de estoque para venda imediata de diversos consumíveis para 
                  Metalização por Aspersão Térmica, Brasagem, Hardfacing e Soldas Especiais.
                </p>
                <p className="leading-relaxed">
                  Colocamos todo o nosso conhecimento e experiência para encontrar a melhor solução 
                  para os nossos clientes, sempre com foco na qualidade e na excelência técnica.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="bg-secondary p-8 border border-border hover:border-primary/30 transition-colors"
                >
                  <stat.icon className="w-8 h-8 text-primary mb-4" />
                  <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-background p-8 border border-border">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certificacoes" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Certificações
              </span>
              <div className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Qualidade Certificada
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert) => (
              <div 
                key={cert}
                className="flex items-center gap-3 bg-secondary px-6 py-4 border border-border"
              >
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Representadas */}
      <section id="representadas" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-wider uppercase">
                Nossas Representadas
              </span>
              <div className="w-12 h-[2px] bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Parceiros com Tecnologia de Ponta
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <div 
                key={partner.name}
                className="bg-white/5 backdrop-blur-sm p-6 border border-white/10 hover:border-accent/30 transition-colors"
              >
                <h3 className="text-lg font-bold mb-2">{partner.name}</h3>
                <p className="text-primary-foreground/70 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
