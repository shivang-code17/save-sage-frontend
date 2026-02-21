import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function ProductNotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-spice-cream pt-20 flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-spice-dark mb-4">
            Product Not Found
          </h1>
          <p className="text-spice-earth mb-8 max-w-md mx-auto">
            Sorry, the product you are looking for does not exist or has been removed.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full bg-spice-red px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-spice-dark"
          >
            Browse All Products
          </Link>
        </div>
      </main>
    </>
  )
}
