"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { categories } from "@/lib/products"
import { getProducts, type Product } from "@/lib/api"
import { cn } from "@/lib/utils"
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react"

const SORT_MAP: Record<string, string> = {
  featured: "featured",
  newest: "newest",
  "price-low": "price_asc",
  "price-high": "price_desc",
  rating: "rating",
}

export default function ShopPage() {
  const searchParams = useSearchParams()
  const categoryFromUrl = searchParams.get("category")

  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<string>("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (categoryFromUrl && categories.some((c) => c.id === categoryFromUrl)) {
      setActiveCategory(categoryFromUrl)
    }
  }, [categoryFromUrl])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getProducts({
        category: activeCategory,
        search: searchQuery || undefined,
        sort: SORT_MAP[sortBy] || "featured",
      })
      setProducts(data.products)
    } catch (err) {
      setError("Failed to load products. Make sure the backend is running.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [activeCategory, searchQuery, sortBy])

  useEffect(() => {
    const debounce = setTimeout(fetchProducts, searchQuery ? 300 : 0)
    return () => clearTimeout(debounce)
  }, [fetchProducts, searchQuery])

  const filteredProducts = products

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-spice-cream pt-20">
        {/* Hero Banner */}
        <section className="bg-spice-dark py-16 px-6">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-spice-cream">
              Our Collection
            </h1>
            <p className="mt-4 text-spice-cream/70 max-w-2xl mx-auto">
              Discover our curated selection of premium, organically sourced spices
              from the finest farms across India.
            </p>
          </div>
        </section>

        {/* Filters and Search Bar */}
        <section className="sticky top-16 z-20 bg-white/95 backdrop-blur-sm border-b border-spice-earth/10 shadow-sm">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-spice-earth/50" />
                <input
                  type="text"
                  placeholder="Search spices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-spice-earth/20 bg-spice-cream/50 py-3 pl-12 pr-4 text-sm text-spice-dark placeholder:text-spice-earth/50 focus:border-spice-red/50 focus:outline-none focus:ring-2 focus:ring-spice-red/20 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-spice-earth/50 hover:text-spice-dark transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Sort and Filter Toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all md:hidden",
                    showFilters
                      ? "bg-spice-red text-white"
                      : "bg-spice-earth/10 text-spice-dark hover:bg-spice-earth/20"
                  )}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-spice-earth/20 bg-white py-2.5 px-4 pr-10 text-sm text-spice-dark focus:border-spice-red/50 focus:outline-none focus:ring-2 focus:ring-spice-red/20 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Category Tabs - Desktop */}
            <div className="hidden md:flex items-center gap-2 mt-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                    activeCategory === category.id
                      ? "bg-spice-red text-white shadow-md"
                      : "bg-transparent text-spice-dark hover:bg-spice-earth/10"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Category Tabs - Mobile (Collapsible) */}
            <div
              className={cn(
                "flex flex-wrap gap-2 mt-4 md:hidden overflow-hidden transition-all duration-300",
                showFilters ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id)
                    setShowFilters(false)
                  }}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                    activeCategory === category.id
                      ? "bg-spice-red text-white"
                      : "bg-spice-earth/10 text-spice-dark hover:bg-spice-earth/20"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 px-6">
          <div className="mx-auto max-w-7xl">
            {/* Results Count */}
            <div className="mb-8 flex items-center justify-between">
              <p className="text-sm text-spice-earth">
                {loading ? (
                  <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Loading products...</span>
                ) : (
                  <>Showing <span className="font-semibold text-spice-dark">{filteredProducts.length}</span> products</>
                )}
              </p>
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-sm text-spice-red hover:underline">
                  Clear search
                </button>
              )}
            </div>

            {/* Error State */}
            {error && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-spice-red font-medium mb-2">{error}</p>
                <button onClick={fetchProducts} className="text-sm text-spice-dark underline">Retry</button>
              </div>
            )}

            {/* Loading Skeleton */}
            {loading && !error && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="rounded-2xl bg-spice-earth/10 animate-pulse aspect-[3/4]" />
                ))}
              </div>
            )}

            {/* Product Grid */}
            {!loading && !error && filteredProducts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 75}ms`, animationFillMode: "both" }}
                  >
                    <ProductCardWithBadges product={product} />
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="rounded-full bg-spice-earth/10 p-6 mb-6">
                  <Search className="h-10 w-10 text-spice-earth/50" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-spice-dark mb-2">No products found</h3>
                <p className="text-spice-earth max-w-md">
                  We couldn&apos;t find any products matching your search. Try different keywords or browse our categories.
                </p>
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("all") }}
                  className="mt-6 rounded-full bg-spice-red px-6 py-3 text-sm font-medium text-white hover:bg-spice-dark transition-colors"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

function ProductCardWithBadges({ product }: { product: Product }) {
  return (
    <div className="relative h-full">
      {/* Badges */}
      {(product.is_new || product.is_bestseller) && (
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
          {product.is_new && (
            <span className="rounded-full bg-spice-turmeric px-2.5 py-1 text-xs font-semibold text-spice-dark">
              NEW
            </span>
          )}
          {product.is_bestseller && (
            <span className="rounded-full bg-spice-red px-2.5 py-1 text-xs font-semibold text-white">
              BESTSELLER
            </span>
          )}
        </div>
      )}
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
  )
}
