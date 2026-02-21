"use client"

import { useState, useEffect } from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { getProduct, getProducts, addToCart, getCurrentUser, type Product } from "@/lib/api"
import { Button } from "@/components/ui/button"
import {
  Star,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  Shield,
  Leaf,
  ChevronLeft,
  Heart,
  Loader2,
  CheckCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ProductReviews } from "@/components/product-reviews"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string

  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">("description")
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [cartLoading, setCartLoading] = useState(false)
  const [cartSuccess, setCartSuccess] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const data = await getProduct(productId)
        setProduct(data)
        const related = await getProducts({ category: data.category })
        setRelatedProducts(related.products.filter((p) => p.id !== productId).slice(0, 4))
      } catch {
        notFound()
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [productId])

  const handleAddToCart = async () => {
    const user = getCurrentUser()
    if (!user) {
      alert("Please sign in to add items to your cart.")
      return
    }
    setCartLoading(true)
    try {
      await addToCart(productId, quantity)
      setCartSuccess(true)
      setTimeout(() => setCartSuccess(false), 2500)
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to add to cart")
    } finally {
      setCartLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white pt-20 flex items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-spice-red" />
        </main>
      </>
    )
  }

  if (!product) return null

  const fullStars = Math.floor(product.rating)
  const hasHalfStar = product.rating % 1 >= 0.5

  const incrementQuantity = () => setQuantity((q) => Math.min(q + 1, 10))
  const decrementQuantity = () => setQuantity((q) => Math.max(q - 1, 1))

  const productDetails = {
    origin: "India",
    shelfLife: "12 months",
    storage: "Store in a cool, dry place away from direct sunlight",
    ingredients: "100% Pure " + product.name.split(" ").slice(-2).join(" "),
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-20">
        {/* Breadcrumb */}
        <div className="bg-spice-cream/50 border-b border-spice-earth/10">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-spice-earth/70 hover:text-spice-dark transition-colors">Home</Link>
              <span className="text-spice-earth/40">/</span>
              <Link href="/shop" className="text-spice-earth/70 hover:text-spice-dark transition-colors">Shop</Link>
              <span className="text-spice-earth/40">/</span>
              <span className="text-spice-dark font-medium">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Back Button - Mobile */}
        <div className="md:hidden px-6 py-4">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-spice-earth hover:text-spice-dark transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </div>

        {/* Product Section */}
        <section className="py-8 md:py-16 px-6">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
              {/* Image Gallery */}
              <div className="relative">
                <div className="sticky top-24">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-spice-cream">
                    <Image
                      src={product.image_src || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.is_new && (
                        <span className="rounded-full bg-spice-turmeric px-4 py-1.5 text-sm font-semibold text-spice-dark">NEW</span>
                      )}
                      {product.is_bestseller && (
                        <span className="rounded-full bg-spice-red px-4 py-1.5 text-sm font-semibold text-white">BESTSELLER</span>
                      )}
                    </div>
                    <button
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={cn(
                        "absolute top-4 right-4 p-3 rounded-full transition-all duration-300",
                        isWishlisted ? "bg-spice-red text-white" : "bg-white/90 text-spice-earth hover:bg-white hover:text-spice-red"
                      )}
                    >
                      <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-6">
                <Link
                  href={`/shop?category=${product.category}`}
                  className="text-sm font-medium uppercase tracking-wider text-spice-red hover:underline w-fit"
                >
                  {product.category === "powders" ? "Powder Spices" : product.category === "whole" ? "Whole Spices" : "Spice Blends"}
                </Link>

                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-spice-dark leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < fullStars
                          ? "fill-spice-turmeric text-spice-turmeric"
                          : i === fullStars && hasHalfStar
                            ? "fill-spice-turmeric/50 text-spice-turmeric"
                            : "fill-spice-earth/20 text-spice-earth/20"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-spice-dark">{product.rating}</span>
                  <span className="text-spice-earth">({product.review_count} reviews)</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-semibold text-spice-red">₹{product.price}</span>
                  <span className="text-lg text-spice-earth">{product.weight}</span>
                </div>

                <p className="text-lg text-spice-earth leading-relaxed">{product.description}</p>

                <hr className="border-spice-earth/10" />

                {/* Quantity Selector */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-medium text-spice-dark">Quantity</label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-spice-earth/20 rounded-lg overflow-hidden">
                      <button onClick={decrementQuantity} disabled={quantity <= 1} className="p-3 hover:bg-spice-cream transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        <Minus className="h-4 w-4 text-spice-dark" />
                      </button>
                      <span className="w-12 text-center text-lg font-medium text-spice-dark">{quantity}</span>
                      <button onClick={incrementQuantity} disabled={quantity >= 10} className="p-3 hover:bg-spice-cream transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        <Plus className="h-4 w-4 text-spice-dark" />
                      </button>
                    </div>
                    <span className="text-sm text-spice-earth">
                      Total: <span className="font-semibold text-spice-dark">₹{product.price * quantity}</span>
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={cartLoading || cartSuccess}
                    className="flex-1 flex items-center justify-center gap-3 bg-spice-red px-8 py-6 text-base font-medium text-white transition-all duration-300 hover:bg-spice-dark disabled:opacity-80"
                  >
                    {cartLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : cartSuccess ? (
                      <><CheckCircle className="h-5 w-5" /> Added to Cart!</>
                    ) : (
                      <><ShoppingCart className="h-5 w-5" /> Add to Cart</>
                    )}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="flex-1 border-2 border-spice-dark px-8 py-6 text-base font-medium text-spice-dark transition-all duration-300 hover:bg-spice-dark hover:text-white bg-transparent"
                  >
                    Buy Now
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {[
                    { icon: Truck, title: "Free Shipping", sub: "Orders over ₹500" },
                    { icon: Shield, title: "Quality Assured", sub: "100% authentic" },
                    { icon: Leaf, title: "Organic", sub: "Certified farms" },
                  ].map(({ icon: Icon, title, sub }) => (
                    <div key={title} className="flex items-center gap-3 p-4 rounded-xl bg-spice-cream/50">
                      <Icon className="h-5 w-5 text-spice-red flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-spice-dark">{title}</p>
                        <p className="text-xs text-spice-earth">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Details Tabs */}
        <section className="py-12 px-6 bg-spice-cream/30">
          <div className="mx-auto max-w-7xl">
            <div className="flex border-b border-spice-earth/20">
              {(["description", "details", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-4 text-sm font-medium capitalize transition-all duration-300 border-b-2 -mb-[2px]",
                    activeTab === tab ? "border-spice-red text-spice-red" : "border-transparent text-spice-earth hover:text-spice-dark"
                  )}
                >
                  {tab === "reviews" ? `Reviews (${product.review_count})` : tab}
                </button>
              ))}
            </div>

            <div className="py-8">
              {activeTab === "description" && (
                <div className="prose prose-lg max-w-none">
                  <p className="text-spice-earth leading-relaxed">{product.description} Our {product.name} is carefully sourced from the finest farms across India.</p>
                  <p className="text-spice-earth leading-relaxed mt-4">
                    Each batch is hand-selected and processed using traditional methods to preserve the natural oils and aromatic compounds that make our spices exceptional.
                  </p>
                </div>
              )}

              {activeTab === "details" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(productDetails).map(([key, value]) => (
                    <div key={key} className="flex items-start gap-4 p-4 rounded-xl bg-white">
                      <div className="w-full">
                        <p className="text-sm font-medium text-spice-earth capitalize mb-1">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                        <p className="text-spice-dark">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="pt-4">
                  <ProductReviews
                    productId={product.id}
                    rating={product.rating}
                    reviewCount={product.review_count}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 px-6">
            <div className="mx-auto max-w-7xl">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-spice-dark mb-8">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    id={p.id}
                    name={p.name}
                    price={p.price}
                    weight={p.weight}
                    rating={p.rating}
                    reviewCount={p.review_count}
                    imageSrc={p.image_src}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  )
}
