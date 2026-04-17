import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Lightbulb, 
  GraduationCap, 
  Headphones, 
  Wrench,
  ArrowRight,
  CheckCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Serviços | Comersul - Aspersão Térmica e Soldas Especiais",
  description: "Conheça nossos serviços de assistência técnica, consultoria, treinamento e desenvolvimento de aplicações.",
}

const services = [
  {
    icon: Lightbulb,
    title: "Desenvolvimento de Aplicação",
    description: "Nossa equipe de engenharia trabalha lado a lado com você para desenvolver a solução ideal para sua aplicação específica.",
    features: [
      "Análise de requisitos técnicos",
      "Seleção de materiais e processos",
      "Testes de laboratório",
      "Validação em campo",
      "Documentação técnica completa",
    ],
  },
  {
    icon: GraduationCap,
    title: "Treinamento In Company",
    description: "Capacitamos sua equipe com conhecimento técnico avançado em processos de aspersão térmica e soldas especiais.",
    features: [
      "Treinamento teórico e prático",
      "Certificação de operadores",
      "Material didático completo",
      "Acompanhamento pós-treinamento",
      "Atualização contínua",
    ],
  },
  {
    icon: Headphones,
    title: "Consultoria Técnica",
    description: "Oferecemos consultoria especializada para otimização de processos e resolução de problemas técnicos.",
    features: [
      "Diagnóstico de processos",
      "Otimização de parâmetros",
      "Redução de custos",
      "Melhoria de qualidade",
      "Análise de falhas",
    ],
  },
  {
    icon: Wrench,
    title: "Assistência Técnica",
    id: "assistencia",
    description: "Suporte técnico especializado para instalação, manutenção e operação de equipamentos.",
    features: [
      "Instalação de equipamentos",
      "Manutenção preventiva",
      "Manutenção corretiva",
      "Peças de reposição",
      "Suporte remoto 24/7",
    ],
  },
]

const process = [
  {
    step: "01",
    title: "Discussão Técnica",
    description: "Reunião com sua engenharia para entender as necessidades específicas",
  },
  {
    step: "02",
    title: "Desenvolvimento da Solução",
    description: "Análise técnica e proposta da melhor solução para sua aplicação",
  },
  {
    step: "03",
    title: "Implementação",
    description: "Execução do projeto com acompanhamento técnico especializado",
  },
  {
    step: "04",
    title: "Pós-Venda",
    description: "Apoio permanente com assistência técnica e suporte contínuo",
  },
]

export default function ServicosPage() {
  return (
    <main className="min-h-screen">
      <Header variant="solid" />
      
      <PageHero 
        title="Nossos Serviços"
        subtitle="Soluções completas em assistência técnica, consultoria e treinamento para sua operação"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Serviços" },
        ]}
      />

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card 
                key={service.title} 
                id={service.id}
                className="border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                      <p className="text-muted-foreground mb-6">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Como Atuamos
              </span>
              <div className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Nosso Processo de Trabalho
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-[2px] bg-border -translate-x-1/2 z-0" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Precisa de Suporte Técnico?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Nossa equipe de especialistas está pronta para ajudar você a encontrar 
            a melhor solução para sua aplicação.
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
