"use client"

import { useCallback, useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { ProductCard } from "@/components/product-card"
import { getProducts, type Product } from "@/lib/api"
import { cn } from "@/lib/utils"

export function ProductCarousel() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    getProducts({ sort: "featured" })
      .then((data) => setProducts(data.products.slice(0, 6)))
      .catch(console.error)
  }, [])

  const scrollPrev = useCallback(() => { api?.scrollPrev() }, [api])
  const scrollNext = useCallback(() => { api?.scrollNext() }, [api])

  useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => setCurrent(api.selectedScrollSnap()))
  }, [api])

  if (products.length === 0) return null

  return (
    <div className="relative w-full px-0">
      <Carousel
        setApi={setApi}
        opts={{ align: "center", loop: true, skipSnaps: false, dragFree: false }}
        className="w-full"
      >
        <CarouselContent className="ml-0">
          {products.map((product, index) => {
            const isActive = index === current
            return (
              <CarouselItem
                key={product.id}
                className="basis-full sm:basis-1/2 lg:basis-1/3 flex items-center justify-center px-2 md:px-4"
              >
                <div
                  className={cn(
                    "w-full max-w-xs transition-all duration-500 ease-out cursor-grab active:cursor-grabbing",
                    isActive ? "scale-100 opacity-100 blur-0" : "scale-[0.9] opacity-40 blur-[3px]"
                  )}
                >
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    weight={product.weight}
                    rating={product.rating}
                    reviewCount={product.review_count}
                    imageSrc={product.image_src}
                  />
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {products.map((product, index) => (
          <button
            key={product.id}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              index === current ? "w-8 bg-spice-red" : "w-2 bg-spice-earth/30 hover:bg-spice-earth/50"
            )}
            aria-label={`Go to ${product.name}`}
          />
        ))}
      </div>

      <p className="text-center text-sm text-spice-earth/60 mt-4">
        Swipe to explore more products
      </p>
    </div>
  )
}
