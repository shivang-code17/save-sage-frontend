import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/spices-hero.jpg"
          alt="Artisanal Indian spices arranged on dark wood"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-spice-dark/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-4xl">
          {/* Decorative element */}
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-spice-turmeric" />
            <span className="font-sans text-sm uppercase tracking-[0.3em] text-spice-turmeric">
              Est. 2018
            </span>
            <span className="h-px w-12 bg-spice-turmeric" />
          </div>

          {/* Brand Name */}
          <h1 className="font-serif text-5xl font-semibold tracking-wide text-spice-cream md:text-7xl lg:text-8xl">
            <span className="block text-balance">Crave Save Spices</span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 font-serif text-xl font-normal italic text-spice-turmeric md:text-2xl lg:text-3xl">
            The Soul of Indian Cooking
          </p>

          {/* Subtitle */}
          <p className="mx-auto mt-8 max-w-2xl font-sans text-base leading-relaxed text-spice-cream/80 md:text-lg">
            Organically sourced from small family farms across India.
            Hand-selected, stone-ground, and delivered fresh to preserve
            the authentic flavors and aromas of the subcontinent.
          </p>

          {/* CTA Button */}
          <div className="mt-12">
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-none border-2 border-spice-turmeric bg-spice-turmeric px-10 py-6 font-sans text-base font-medium uppercase tracking-[0.2em] text-spice-dark transition-all duration-300 hover:bg-transparent hover:text-spice-turmeric"
            >
              <Link href="/shop">
                Shop Now
                <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-spice-cream/60">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-sans text-sm uppercase tracking-wider">100% Organic</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-sans text-sm uppercase tracking-wider">Single Origin</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-sans text-sm uppercase tracking-wider">Free Shipping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-spice-cream/50">
          <span className="font-sans text-xs uppercase tracking-widest">Explore</span>
          <div className="h-12 w-px bg-gradient-to-b from-spice-cream/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
