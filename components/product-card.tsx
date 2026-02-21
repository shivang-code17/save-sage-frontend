"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductCardProps {
  id?: string
  name?: string
  price?: number
  weight?: string
  rating?: number
  reviewCount?: number
  imageSrc?: string
}

export function ProductCard({
  id = "kashmiri-chilli",
  name = "Kashmiri Chilli Powder",
  price = 250,
  weight = "250g pack",
  rating = 4.8,
  reviewCount = 124,
  imageSrc = "/images/kashmiri-chilli.jpg",
}: ProductCardProps) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <article className="group relative flex flex-col h-full w-full overflow-hidden rounded-lg md:rounded-xl border border-spice-earth/20 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-spice-red/30">
      {/* Clickable Image Container */}
      <Link href={`/product/${id}`} className="block flex-shrink-0">
        <div className="relative aspect-square overflow-hidden bg-spice-cream/50">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
          {/* Weight Badge */}
          <span className="absolute top-2 md:top-3 left-2 md:left-3 rounded-full bg-spice-dark/90 px-2 md:px-3 py-1 text-xs font-medium tracking-wide text-spice-cream">
            {weight}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col gap-1.5 md:gap-2 p-3 md:p-4 flex-grow">
        {/* Title */}
        <Link href={`/product/${id}`}>
          <h3 className="font-serif text-base md:text-lg font-semibold text-spice-dark leading-tight hover:text-spice-red transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 flex-wrap">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 md:h-3.5 w-3 md:w-3.5 ${
                  i < fullStars
                    ? "fill-spice-turmeric text-spice-turmeric"
                    : i === fullStars && hasHalfStar
                      ? "fill-spice-turmeric/50 text-spice-turmeric"
                      : "fill-spice-earth/20 text-spice-earth/20"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-spice-earth">
            {rating}
          </span>
          <span className="text-xs text-spice-earth/60">
            ({reviewCount})
          </span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-2 pt-1 md:pt-2 mt-auto">
          <p className="text-lg md:text-xl font-semibold text-spice-red">
            ₹{price}
          </p>
          <Button
            size="sm"
            className="group/btn flex items-center gap-1 md:gap-1.5 bg-spice-red px-2 md:px-3 py-1.5 md:py-2 text-xs font-medium text-white transition-all duration-300 hover:bg-spice-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <ShoppingCart className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="hidden sm:inline">Add</span>
          </Button>
        </div>
      </div>
    </article>
  )
}
