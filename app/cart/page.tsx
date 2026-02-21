"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import {
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    getCurrentUser,
    type Cart,
    type CartItem,
} from "@/lib/api"
import {
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    ArrowRight,
    Loader2,
    PackageOpen,
} from "lucide-react"

export default function CartPage() {
    const router = useRouter()
    const [cart, setCart] = useState<Cart | null>(null)
    const [loading, setLoading] = useState(true)
    const [updatingItemId, setUpdatingItemId] = useState<string | null>(null)
    const [clearing, setClearing] = useState(false)

    const user = typeof window !== "undefined" ? getCurrentUser() : null

    const fetchCart = async () => {
        try {
            const data = await getCart()
            setCart(data)
        } catch {
            setCart(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!user) {
            setLoading(false)
            return
        }
        fetchCart()
    }, [])

    const handleUpdateQuantity = async (item: CartItem, delta: number) => {
        const newQty = item.quantity + delta
        setUpdatingItemId(item.id)
        try {
            if (newQty <= 0) {
                const res = await removeCartItem(item.id)
                setCart(res)
            } else {
                const res = await updateCartItem(item.id, newQty)
                setCart(res)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setUpdatingItemId(null)
        }
    }

    const handleRemoveItem = async (itemId: string) => {
        setUpdatingItemId(itemId)
        try {
            const res = await removeCartItem(itemId)
            setCart(res)
        } catch (err) {
            console.error(err)
        } finally {
            setUpdatingItemId(null)
        }
    }

    const handleClearCart = async () => {
        setClearing(true)
        try {
            await clearCart()
            setCart({ cart_id: cart?.cart_id || "", items: [], total: 0, item_count: 0 })
        } catch (err) {
            console.error(err)
        } finally {
            setClearing(false)
        }
    }

    // Not logged in
    if (!user) {
        return (
            <>
                <Navbar />
                <main className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-spice-cream/30 px-6 py-20">
                    <ShoppingBag className="h-16 w-16 text-spice-earth/30 mb-6" />
                    <h1 className="font-serif text-3xl font-semibold text-spice-dark mb-3">Your Cart</h1>
                    <p className="text-spice-earth mb-8">Please sign in to view your cart.</p>
                    <Link href="/auth">
                        <Button className="bg-spice-dark hover:bg-spice-red text-white px-8 py-6">
                            Sign In
                        </Button>
                    </Link>
                </main>
            </>
        )
    }

    // Loading
    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-spice-cream/30">
                    <Loader2 className="h-10 w-10 animate-spin text-spice-red" />
                </main>
            </>
        )
    }

    const items = cart?.items || []
    const isEmpty = items.length === 0

    return (
        <>
            <Navbar />
            <main className="min-h-[calc(100vh-64px)] bg-spice-cream/30 pt-20">
                {/* Header */}
                <div className="mx-auto max-w-6xl px-6 pb-6">
                    <h1 className="font-serif text-3xl md:text-4xl font-semibold text-spice-dark">
                        Shopping Cart
                    </h1>
                    {!isEmpty && (
                        <p className="text-spice-earth mt-1">{cart?.item_count} item{cart?.item_count !== 1 ? "s" : ""} in your cart</p>
                    )}
                </div>

                {isEmpty ? (
                    /* Empty Cart */
                    <div className="mx-auto max-w-6xl px-6 py-16 text-center">
                        <PackageOpen className="h-20 w-20 text-spice-earth/20 mx-auto mb-6" />
                        <h2 className="font-serif text-2xl font-semibold text-spice-dark mb-3">
                            Your cart is empty
                        </h2>
                        <p className="text-spice-earth mb-8 max-w-md mx-auto">
                            Explore our collection of premium spices and add your favorites to the cart.
                        </p>
                        <Link href="/shop">
                            <Button className="bg-spice-red hover:bg-spice-dark text-white px-8 py-6 text-base">
                                <ShoppingBag className="h-5 w-5 mr-2" />
                                Continue Shopping
                            </Button>
                        </Link>
                    </div>
                ) : (
                    /* Cart with Items */
                    <div className="mx-auto max-w-6xl px-6 pb-16">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Items List */}
                            <div className="lg:col-span-2 space-y-4">
                                {items.map((item) => {
                                    const product = item.products
                                    if (!product) return null
                                    const isUpdating = updatingItemId === item.id

                                    return (
                                        <div
                                            key={item.id}
                                            className={`flex gap-4 md:gap-6 p-4 md:p-6 bg-white rounded-2xl border border-spice-earth/10 shadow-sm transition-opacity ${isUpdating ? "opacity-60" : ""}`}
                                        >
                                            {/* Product Image */}
                                            <Link href={`/product/${product.id}`} className="flex-shrink-0">
                                                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden bg-spice-cream">
                                                    <Image
                                                        src={product.image_src || "/placeholder.svg"}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            </Link>

                                            {/* Product Details */}
                                            <div className="flex-1 flex flex-col justify-between min-w-0">
                                                <div>
                                                    <Link
                                                        href={`/product/${product.id}`}
                                                        className="font-serif text-lg md:text-xl font-semibold text-spice-dark hover:text-spice-red transition-colors line-clamp-1"
                                                    >
                                                        {product.name}
                                                    </Link>
                                                    <p className="text-sm text-spice-earth mt-0.5">{product.weight}</p>
                                                    <p className="text-sm text-spice-earth/60 capitalize">{product.category}</p>
                                                </div>

                                                <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                                                    {/* Quantity Selector */}
                                                    <div className="flex items-center border border-spice-earth/20 rounded-lg overflow-hidden">
                                                        <button
                                                            onClick={() => handleUpdateQuantity(item, -1)}
                                                            disabled={isUpdating}
                                                            className="p-2 hover:bg-spice-cream transition-colors disabled:opacity-50"
                                                            aria-label="Decrease quantity"
                                                        >
                                                            <Minus className="h-3.5 w-3.5 text-spice-dark" />
                                                        </button>
                                                        <span className="w-10 text-center text-sm font-medium text-spice-dark">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => handleUpdateQuantity(item, 1)}
                                                            disabled={isUpdating || item.quantity >= 10}
                                                            className="p-2 hover:bg-spice-cream transition-colors disabled:opacity-50"
                                                            aria-label="Increase quantity"
                                                        >
                                                            <Plus className="h-3.5 w-3.5 text-spice-dark" />
                                                        </button>
                                                    </div>

                                                    {/* Price */}
                                                    <span className="text-lg font-semibold text-spice-red">
                                                        ₹{(product.price * item.quantity).toFixed(2)}
                                                    </span>

                                                    {/* Remove */}
                                                    <button
                                                        onClick={() => handleRemoveItem(item.id)}
                                                        disabled={isUpdating}
                                                        className="p-2 text-spice-earth/50 hover:text-spice-red hover:bg-spice-red/5 rounded-lg transition-colors disabled:opacity-50"
                                                        aria-label="Remove item"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}

                                {/* Clear Cart */}
                                <div className="pt-2">
                                    <button
                                        onClick={handleClearCart}
                                        disabled={clearing}
                                        className="text-sm text-spice-earth/60 hover:text-spice-red transition-colors underline underline-offset-4"
                                    >
                                        {clearing ? "Clearing..." : "Clear entire cart"}
                                    </button>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="sticky top-24 bg-white rounded-2xl border border-spice-earth/10 shadow-sm p-6">
                                    <h2 className="font-serif text-xl font-semibold text-spice-dark mb-6">
                                        Order Summary
                                    </h2>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between text-spice-earth">
                                            <span>Subtotal ({cart?.item_count} items)</span>
                                            <span className="font-medium text-spice-dark">₹{cart?.total.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-spice-earth">
                                            <span>Shipping</span>
                                            <span className="font-medium text-green-600">
                                                {(cart?.total || 0) >= 500 ? "Free" : "₹49.00"}
                                            </span>
                                        </div>
                                        <hr className="border-spice-earth/10 my-4" />
                                        <div className="flex justify-between text-lg font-semibold text-spice-dark">
                                            <span>Total</span>
                                            <span className="text-spice-red">
                                                ₹{(
                                                    (cart?.total || 0) + ((cart?.total || 0) >= 500 ? 0 : 49)
                                                ).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    {(cart?.total || 0) < 500 && (
                                        <p className="text-xs text-spice-earth/60 mt-3 bg-spice-cream/50 p-3 rounded-lg">
                                            Add ₹{(500 - (cart?.total || 0)).toFixed(2)} more for free shipping!
                                        </p>
                                    )}

                                    <Button
                                        className="w-full mt-6 bg-spice-red hover:bg-spice-dark text-white py-6 text-base font-medium"
                                        onClick={() => alert("Checkout coming soon!")}
                                    >
                                        Proceed to Checkout
                                        <ArrowRight className="h-5 w-5 ml-2" />
                                    </Button>

                                    <Link
                                        href="/shop"
                                        className="block text-center text-sm text-spice-earth hover:text-spice-red mt-4 transition-colors"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    )
}
