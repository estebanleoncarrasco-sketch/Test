import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { HomeProducts } from "@/components/home-products"
import { HomeAbout } from "@/components/home-about"
import { Partners } from "@/components/partners"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header variant="transparent" />
      <Hero />
      <Services />
      <HomeProducts />
      <HomeAbout />
      <Partners />
      <Footer />
    </main>
  )
}
