"use client"

import Link from "next/link"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  Instagram, 
  Youtube,
  Facebook
} from "lucide-react"

const navigation = {
  processos: [
    { name: "Aspersão Térmica", href: "/processos/aspersao-termica" },
    { name: "Brasagem", href: "/processos/brasagem" },
    { name: "Soldagem", href: "/processos/soldagem" },
    { name: "Hardfacing", href: "/processos/hardfacing" },
  ],
  produtos: [
    { name: "Sistemas HVOF", href: "/produtos/hvof" },
    { name: "Plasma Spray", href: "/produtos/plasma" },
    { name: "Arc Spray", href: "/produtos/arc-spray" },
    { name: "Consumíveis", href: "/produtos/consumiveis" },
    { name: "Tochas e Pistolas", href: "/produtos/tochas" },
  ],
  empresa: [
    { name: "Sobre Nós", href: "/empresa" },
    { name: "Serviços", href: "/servicos" },
    { name: "Representadas", href: "/empresa#representadas" },
    { name: "Certificações", href: "/empresa#certificacoes" },
  ],
  suporte: [
    { name: "Contato", href: "/contato" },
    { name: "Assistência Técnica", href: "/servicos#assistencia" },
    { name: "Downloads", href: "/downloads" },
    { name: "FAQ", href: "/faq" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Logo and Description */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">C</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight">COMERSUL</span>
                <span className="text-xs tracking-widest uppercase text-background/60">
                  Aspersão Térmica
                </span>
              </div>
            </Link>
            <p className="text-background/60 text-sm leading-relaxed mb-6 max-w-xs">
              Desde 1994 desenvolvendo parcerias internacionais para o mercado de tratamento 
              e recuperação de superfícies com equipamentos e insumos de alta qualidade.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+551140026789" className="text-background/80 hover:text-accent transition-colors">
                  +55 11 4002-6789
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:contato@comersul.com.br" className="text-background/80 hover:text-accent transition-colors">
                  contato@comersul.com.br
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-background/60">
                  São Paulo - SP, Brasil
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/5 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/5 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/5 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/5 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Processos */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Processos</h4>
            <ul className="space-y-3">
              {navigation.processos.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-sm text-background/60 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produtos */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Produtos</h4>
            <ul className="space-y-3">
              {navigation.produtos.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-sm text-background/60 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Empresa</h4>
            <ul className="space-y-3">
              {navigation.empresa.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-sm text-background/60 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Suporte</h4>
            <ul className="space-y-3">
              {navigation.suporte.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-sm text-background/60 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
            <p>&copy; {new Date().getFullYear()} Comersul. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link href="/termos" className="hover:text-accent transition-colors">
                Termos de Uso
              </Link>
              <Link href="/privacidade" className="hover:text-accent transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
