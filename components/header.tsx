"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, Mail, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const processos = [
  {
    title: "Aspersão Térmica",
    description: "Processos de metalização com revestimentos de alta performance",
    href: "/processos/aspersao-termica",
  },
  {
    title: "Brasagem",
    description: "União de metais através do aquecimento controlado",
    href: "/processos/brasagem",
  },
  {
    title: "Soldagem",
    description: "Soldas especiais com ligas de alta tecnologia",
    href: "/processos/soldagem",
  },
  {
    title: "Hardfacing",
    description: "Revestimentos de proteção contra desgaste",
    href: "/processos/hardfacing",
  },
]

const produtos = [
  {
    title: "Sistemas HVOF",
    description: "Equipamentos de aspersão de alta velocidade",
    href: "/produtos/hvof",
  },
  {
    title: "Plasma Spray",
    description: "Sistemas de aspersão térmica por plasma",
    href: "/produtos/plasma",
  },
  {
    title: "Arc Spray",
    description: "Equipamentos de arco elétrico para metalização",
    href: "/produtos/arc-spray",
  },
  {
    title: "Consumíveis",
    description: "Arames, pós e materiais para aspersão",
    href: "/produtos/consumiveis",
  },
  {
    title: "Tochas e Pistolas",
    description: "Equipamentos manuais e automatizados",
    href: "/produtos/tochas",
  },
  {
    title: "Alimentadores",
    description: "Alimentadores de pó e arame",
    href: "/produtos/alimentadores",
  },
]

interface HeaderProps {
  variant?: "transparent" | "solid"
}

export function Header({ variant = "transparent" }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [processosOpen, setProcessosOpen] = useState(false)
  const [produtosOpen, setProdutosOpen] = useState(false)
  const pathname = usePathname()

  const isHomePage = pathname === "/"
  const shouldBeTransparent = variant === "transparent" && isHomePage

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const headerBg = shouldBeTransparent && !isScrolled
    ? "bg-transparent"
    : "bg-background/95 backdrop-blur-md shadow-lg border-b border-border"

  const textColor = shouldBeTransparent && !isScrolled
    ? "text-white"
    : "text-foreground"

  const mutedColor = shouldBeTransparent && !isScrolled
    ? "text-white/70"
    : "text-muted-foreground"

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-6 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+551140026789" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-4 w-4" />
              <span>+55 11 4002-6789</span>
            </a>
            <a href="mailto:contato@comersul.com.br" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="h-4 w-4" />
              <span>contato@comersul.com.br</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="opacity-80">Segunda - Sexta: 08:00 - 18:00</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className={cn("sticky top-0 z-50 w-full transition-all duration-300", headerBg)}>
        <div className="container mx-auto px-6">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">C</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent" />
              </div>
              <div className="flex flex-col">
                <span className={cn("font-bold text-xl tracking-tight transition-colors", textColor)}>
                  COMERSUL
                </span>
                <span className={cn("text-xs tracking-widest uppercase transition-colors", mutedColor)}>
                  Aspersão Térmica
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <Link href="/" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(
                      "group inline-flex h-10 w-max items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:outline-none",
                      pathname === "/" ? "text-primary" : textColor
                    )}>
                      Início
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/empresa" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(
                      "group inline-flex h-10 w-max items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:outline-none",
                      pathname === "/empresa" ? "text-primary" : textColor
                    )}>
                      Empresa
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent",
                    pathname.startsWith("/processos") ? "text-primary" : textColor
                  )}>
                    Processos
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[500px] gap-3 p-6 md:grid-cols-2">
                      {processos.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 p-4 leading-none no-underline outline-none transition-colors hover:bg-secondary rounded-sm border border-transparent hover:border-border group"
                            >
                              <div className="text-sm font-semibold leading-none text-foreground group-hover:text-primary transition-colors">
                                {item.title}
                              </div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-2">
                                {item.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent",
                    pathname.startsWith("/produtos") ? "text-primary" : textColor
                  )}>
                    Produtos
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[600px] gap-3 p-6 md:grid-cols-3">
                      {produtos.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 p-4 leading-none no-underline outline-none transition-colors hover:bg-secondary rounded-sm border border-transparent hover:border-border group"
                            >
                              <div className="text-sm font-semibold leading-none text-foreground group-hover:text-primary transition-colors">
                                {item.title}
                              </div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-2">
                                {item.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/servicos" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(
                      "group inline-flex h-10 w-max items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:outline-none",
                      pathname === "/servicos" ? "text-primary" : textColor
                    )}>
                      Serviços
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/contato" legacyBehavior passHref>
                    <NavigationMenuLink className={cn(
                      "group inline-flex h-10 w-max items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:outline-none",
                      pathname === "/contato" ? "text-primary" : textColor
                    )}>
                      Contato
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground px-6">
                <Link href="/contato">Solicitar Orçamento</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className={textColor}>
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-lg">C</span>
                      </div>
                      <span className="font-bold text-lg text-foreground">COMERSUL</span>
                    </div>
                  </div>
                  <nav className="flex-1 p-6 overflow-y-auto">
                    <ul className="space-y-2">
                      <li>
                        <Link 
                          href="/" 
                          onClick={() => setMobileOpen(false)} 
                          className={cn(
                            "block py-3 text-lg font-medium transition-colors",
                            pathname === "/" ? "text-primary" : "text-foreground hover:text-primary"
                          )}
                        >
                          Início
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/empresa" 
                          onClick={() => setMobileOpen(false)} 
                          className={cn(
                            "block py-3 text-lg font-medium transition-colors",
                            pathname === "/empresa" ? "text-primary" : "text-foreground hover:text-primary"
                          )}
                        >
                          Empresa
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={() => setProcessosOpen(!processosOpen)}
                          className="flex items-center justify-between w-full py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Processos
                          <ChevronDown className={cn("h-5 w-5 transition-transform", processosOpen && "rotate-180")} />
                        </button>
                        {processosOpen && (
                          <ul className="pl-4 space-y-2 mt-2">
                            {processos.map((item) => (
                              <li key={item.title}>
                                <Link
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {item.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                      <li>
                        <button
                          onClick={() => setProdutosOpen(!produtosOpen)}
                          className="flex items-center justify-between w-full py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Produtos
                          <ChevronDown className={cn("h-5 w-5 transition-transform", produtosOpen && "rotate-180")} />
                        </button>
                        {produtosOpen && (
                          <ul className="pl-4 space-y-2 mt-2">
                            {produtos.map((item) => (
                              <li key={item.title}>
                                <Link
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {item.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                      <li>
                        <Link 
                          href="/servicos" 
                          onClick={() => setMobileOpen(false)} 
                          className={cn(
                            "block py-3 text-lg font-medium transition-colors",
                            pathname === "/servicos" ? "text-primary" : "text-foreground hover:text-primary"
                          )}
                        >
                          Serviços
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/contato" 
                          onClick={() => setMobileOpen(false)} 
                          className={cn(
                            "block py-3 text-lg font-medium transition-colors",
                            pathname === "/contato" ? "text-primary" : "text-foreground hover:text-primary"
                          )}
                        >
                          Contato
                        </Link>
                      </li>
                    </ul>
                  </nav>
                  <div className="p-6 border-t border-border space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <a href="tel:+551140026789">+55 11 4002-6789</a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <a href="mailto:contato@comersul.com.br">contato@comersul.com.br</a>
                    </div>
                    <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Link href="/contato" onClick={() => setMobileOpen(false)}>
                        Solicitar Orçamento
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
