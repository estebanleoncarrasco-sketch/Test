import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Brasagem | Comersul",
  description: "Processos de brasagem para união de metais com alta qualidade e precisão.",
}

const techniques = [
  {
    title: "Brasagem a Vácuo",
    description: "Processo realizado em atmosfera controlada para máxima qualidade de juntas.",
    applications: ["Trocadores de calor", "Componentes aeroespaciais", "Ferramentas de corte"],
  },
  {
    title: "Brasagem por Indução",
    description: "Aquecimento localizado por indução eletromagnética para precisão.",
    applications: ["Juntas complexas", "Produção em série", "Peças pequenas"],
  },
  {
    title: "Brasagem por Chama",
    description: "Processo versátil utilizando chama oxi-combustível.",
    applications: ["Manutenção em campo", "Peças grandes", "Reparos"],
  },
  {
    title: "Brasagem em Forno",
    description: "Processo em forno com atmosfera controlada para grandes volumes.",
    applications: ["Produção em massa", "Componentes automotivos", "Radiadores"],
  },
]

const benefits = [
  "União de metais dissimilares",
  "Juntas herméticas",
  "Baixa distorção térmica",
  "Alta resistência mecânica",
  "Excelente acabamento superficial",
  "Processo automatizável",
]

export default function BrasagemPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Brasagem"
        subtitle="União de metais através do aquecimento controlado com ligas de alta performance"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Processos", href: "/processos" },
          { label: "Brasagem" },
        ]}
      />

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              O que é <span className="text-primary">Brasagem</span>?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Brasagem é um processo de união de metais através do aquecimento abaixo da 
              temperatura de fusão dos mesmos, adicionando-se uma liga de solda com temperatura 
              de fusão inferior. O metal de adição flui por capilaridade entre as superfícies 
              a serem unidas.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 p-4 bg-secondary border border-border">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Techniques */}
          <div className="grid md:grid-cols-2 gap-8">
            {techniques.map((technique) => (
              <Card key={technique.title} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-3">{technique.title}</h3>
                  <p className="text-muted-foreground mb-6">{technique.description}</p>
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
            Precisa de Soluções em Brasagem?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Nossa equipe técnica pode ajudar você a encontrar a solução ideal.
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
