import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductCarousel } from "@/components/product-carousel"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
      
        {/* Product Preview Section */}
        <section className="bg-spice-cream py-16 md:py-24 overflow-hidden">
          <div className="w-full px-4 md:px-6">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-spice-dark text-center mb-8 md:mb-16">
              Featured Products
            </h2>
            <div className="mx-auto">
              <ProductCarousel />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
