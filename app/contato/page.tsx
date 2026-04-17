"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  Building2,
  Globe,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Instagram,
  Youtube
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"

const contactReasons = [
  "Orçamento de Serviços",
  "Informações sobre Produtos",
  "Suporte Técnico",
  "Representação Comercial",
  "Visita Técnica",
  "Outro Assunto",
]

const offices = [
  {
    city: "São Paulo",
    type: "Matriz",
    address: "Av. Industrial, 1500 - Distrito Industrial",
    cep: "05500-000",
    phone: "+55 11 4002-6789",
    email: "sp@comersul.com.br",
  },
  {
    city: "Rio de Janeiro",
    type: "Filial",
    address: "Rua da Indústria, 200 - Centro",
    cep: "20040-020",
    phone: "+55 21 3003-4567",
    email: "rj@comersul.com.br",
  },
  {
    city: "Belo Horizonte",
    type: "Filial",
    address: "Av. Amazonas, 800 - Centro",
    cep: "30180-001",
    phone: "+55 31 3003-7890",
    email: "bh@comersul.com.br",
  },
]

const benefits = [
  {
    icon: Clock,
    title: "Resposta Rápida",
    description: "Retorno em até 24 horas úteis",
  },
  {
    icon: Building2,
    title: "Equipe Especializada",
    description: "Engenheiros e técnicos qualificados",
  },
  {
    icon: Globe,
    title: "Atendimento Nacional",
    description: "Presença em todo o Brasil",
  },
  {
    icon: MessageSquare,
    title: "Suporte Completo",
    description: "Do projeto à execução",
  },
]

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    sector: "",
    reason: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header variant="solid" />
      
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-24 lg:py-32 overflow-hidden">
        {/* Geometric Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/20 transform skew-x-12 origin-top-right" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-wider uppercase">
                Entre em Contato
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance">
              Fale com Nossa{" "}
              <span className="text-accent">Equipe Técnica</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed max-w-2xl">
              Estamos prontos para atender suas necessidades em aspersão térmica, 
              soldas especiais e revestimentos industriais. Solicite uma consulta gratuita.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-secondary border-b border-border">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{benefit.title}</h3>
                  <p className="text-muted-foreground text-xs">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-background border border-border p-8 lg:p-10">
                {!isSubmitted ? (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl lg:text-3xl font-bold mb-3">
                        Solicite um Orçamento
                      </h2>
                      <p className="text-muted-foreground">
                        Preencha o formulário abaixo e nossa equipe entrará em contato 
                        para entender suas necessidades.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nome Completo *</Label>
                          <Input
                            id="name"
                            placeholder="Seu nome completo"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">E-mail Corporativo *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="email@empresa.com"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="h-12"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Telefone *</Label>
                          <Input
                            id="phone"
                            placeholder="+55 (11) 99999-9999"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="company">Empresa *</Label>
                          <Input
                            id="company"
                            placeholder="Nome da sua empresa"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="h-12"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="sector">Setor de Atuação</Label>
                          <Select
                            value={formData.sector}
                            onValueChange={(value) => setFormData({ ...formData, sector: value })}
                          >
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Selecione o setor" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="petroleo">Petróleo e Gás</SelectItem>
                              <SelectItem value="mineracao">Mineração</SelectItem>
                              <SelectItem value="siderurgia">Siderurgia</SelectItem>
                              <SelectItem value="papel">Papel e Celulose</SelectItem>
                              <SelectItem value="energia">Energia</SelectItem>
                              <SelectItem value="automotivo">Automotivo</SelectItem>
                              <SelectItem value="aeronautico">Aeronáutico</SelectItem>
                              <SelectItem value="outro">Outro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reason">Motivo do Contato *</Label>
                          <Select
                            value={formData.reason}
                            onValueChange={(value) => setFormData({ ...formData, reason: value })}
                            required
                          >
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Selecione o motivo" />
                            </SelectTrigger>
                            <SelectContent>
                              {contactReasons.map((reason) => (
                                <SelectItem key={reason} value={reason.toLowerCase()}>
                                  {reason}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Mensagem *</Label>
                        <Textarea
                          id="message"
                          placeholder="Descreva detalhadamente sua necessidade, incluindo informações sobre o projeto, materiais, dimensões e prazos..."
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="resize-none"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
                        <p className="text-sm text-muted-foreground">
                          * Campos obrigatórios
                        </p>
                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full sm:w-auto bg-primary hover:bg-primary/90 px-8"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              Enviando...
                            </>
                          ) : (
                            <>
                              Enviar Solicitação
                              <Send className="ml-2 h-5 w-5" />
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Mensagem Enviada!</h3>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Obrigado pelo seu contato. Nossa equipe técnica analisará sua 
                      solicitação e retornará em até 24 horas úteis.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setIsSubmitted(false)
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          company: "",
                          sector: "",
                          reason: "",
                          message: "",
                        })
                      }}
                    >
                      Enviar nova mensagem
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Contact */}
              <div className="bg-primary text-primary-foreground p-8">
                <h3 className="text-xl font-bold mb-6">Contato Direto</h3>
                
                <div className="space-y-6">
                  <a 
                    href="tel:+551140026789" 
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/60 mb-1">Telefone Principal</p>
                      <p className="font-semibold text-lg">+55 11 4002-6789</p>
                    </div>
                  </a>

                  <a 
                    href="https://wa.me/5511999999999" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/60 mb-1">WhatsApp</p>
                      <p className="font-semibold text-lg">+55 11 99999-9999</p>
                    </div>
                  </a>

                  <a 
                    href="mailto:contato@comersul.com.br" 
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/60 mb-1">E-mail</p>
                      <p className="font-semibold">contato@comersul.com.br</p>
                    </div>
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm text-primary-foreground/60 mb-3">Horário de Atendimento</p>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent" />
                    <div>
                      <p className="font-medium">Segunda a Sexta</p>
                      <p className="text-sm text-primary-foreground/60">08:00 - 18:00</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-sm text-primary-foreground/60 mb-4">Redes Sociais</p>
                  <div className="flex gap-3">
                    <a 
                      href="#" 
                      className="w-10 h-10 bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="w-10 h-10 bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="w-10 h-10 bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                      aria-label="YouTube"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-64 bg-secondary border border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-primary mx-auto mb-3" />
                    <p className="text-muted-foreground font-medium">Mapa Interativo</p>
                    <p className="text-sm text-muted-foreground/60">São Paulo, SP - Brasil</p>
                  </div>
                </div>
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,70,139,0.1) 1px, transparent 1px),
                                     linear-gradient(90deg, rgba(0,70,139,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="py-20 bg-secondary border-t border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Nossas Unidades
              </span>
              <div className="w-12 h-[2px] bg-primary" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold">
              Presença em Todo o Brasil
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div 
                key={index}
                className="bg-background border border-border p-6 hover:border-primary transition-colors group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{office.city}</h3>
                    <span className="text-sm text-muted-foreground">{office.type}</span>
                  </div>
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-foreground">{office.address}</p>
                      <p className="text-muted-foreground">CEP: {office.cep}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-foreground hover:text-primary transition-colors">
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <a href={`mailto:${office.email}`} className="text-foreground hover:text-primary transition-colors">
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                Precisa de Atendimento Urgente?
              </h2>
              <p className="text-primary-foreground/70">
                Nossa equipe de plantão está disponível para emergências industriais.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white px-8"
                asChild
              >
                <a href="tel:+551140026789">
                  <Phone className="mr-2 h-5 w-5" />
                  Ligar Agora
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8"
                asChild
              >
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
