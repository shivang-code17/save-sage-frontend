"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, User, ShoppingBag, Menu, X, LogOut } from "lucide-react"
import { getCurrentUser, getCart, signOut } from "@/lib/api"

const navLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=blends", label: "Blends" },
  { href: "/shop?category=whole", label: "Whole Spices" },
  { href: "/our-story", label: "Our Story" },
]

export function Navbar() {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [user, setUser] = useState<{ full_name: string } | null>(null)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // Load user and cart on mount
    const currentUser = getCurrentUser()
    setUser(currentUser)

    const fetchCart = () => {
      getCart()
        .then((cart) => {
          // Count total quantity of items
          const count = cart.items.reduce((acc, item) => acc + item.quantity, 0)
          setCartCount(count)
        })
        .catch(console.error)
    }

    if (currentUser) {
      fetchCart()
      window.addEventListener("cartUpdated", fetchCart)
      return () => window.removeEventListener("cartUpdated", fetchCart)
    }
  }, [])

  const handleLogout = () => {
    signOut()
    setUser(null)
    setCartCount(0)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-spice-cream">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-semibold tracking-widest text-spice-dark"
        >
          CRAVE SAVE
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-spice-earth transition-colors hover:text-spice-red"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          {/* User Profile */}
          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm font-medium text-spice-dark">Hi, {user.full_name.split(" ")[0]}</span>
              <button
                onClick={handleLogout}
                aria-label="Logout"
                className="text-spice-earth transition-colors hover:text-spice-red"
                title="Logout"
              >
                <LogOut className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              aria-label="Sign In"
              className="text-spice-earth transition-colors hover:text-spice-red"
              title="Sign In"
            >
              <User className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          )}

          {/* Shopping Cart with Badge */}
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative text-spice-earth transition-colors hover:text-spice-red"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-spice-red text-[10px] font-medium text-white">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="text-spice-earth transition-colors hover:text-spice-red md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-spice-cream bg-white md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-sm font-medium text-spice-earth transition-colors hover:text-spice-red"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {!user ? (
              <li>
                <Link
                  href="/auth"
                  className="block py-3 text-sm font-medium text-spice-earth transition-colors hover:text-spice-red"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In / Register
                </Link>
              </li>
            ) : (
              <li>
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full text-left py-3 text-sm font-medium text-spice-earth transition-colors hover:text-spice-red"
                >
                  Logout ({user.full_name})
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  )
}

