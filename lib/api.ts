/**
 * Central API client for the Crave Save Spices FastAPI backend.
 * All calls go to http://localhost:8000 (FastAPI).
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"


// ── Types ─────────────────────────────────────────────────────────────────────

export interface Product {
    id: string
    name: string
    price: number
    weight: string
    rating: number
    review_count: number
    image_src: string
    category: "powders" | "whole" | "blends"
    description: string
    is_new?: boolean
    is_bestseller?: boolean
    stock_quantity?: number
}

export interface CartItem {
    id: string
    quantity: number
    product_id: string
    products: Pick<Product, "id" | "name" | "price" | "weight" | "image_src" | "category">
}

export interface Cart {
    cart_id: string
    items: CartItem[]
    total: number
    item_count: number
}

export interface Review {
    id: string
    rating: number
    body: string | null
    created_at: string
    user_id: string
    is_mine?: boolean
    profiles: { full_name: string; avatar_url: string | null } | null
}

export interface Order {
    id: string
    status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
    total_amount: number
    created_at: string
    shipping_address: ShippingAddress
    order_items: Array<{
        id: string
        quantity: number
        unit_price: number
        products: Pick<Product, "id" | "name" | "image_src">
    }>
}

export interface ShippingAddress {
    full_name: string
    phone: string
    address_line1: string
    address_line2?: string
    city: string
    state: string
    pincode: string
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getAuthHeader(): Record<string, string> {
    if (typeof window === "undefined") return {}
    const token = localStorage.getItem("access_token")
    return token ? { Authorization: `Bearer ${token}` } : {}
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...getAuthHeader(),
            ...(options.headers as Record<string, string> || {}),
        },
    })

    if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: res.statusText }))
        throw new Error(err.detail || "API error")
    }

    return res.json() as Promise<T>
}

// ── Products ──────────────────────────────────────────────────────────────────

export async function getProducts(params?: {
    category?: string
    search?: string
    sort?: string
}): Promise<{ products: Product[]; count: number }> {
    const qs = new URLSearchParams()
    if (params?.category && params.category !== "all") qs.set("category", params.category)
    if (params?.search) qs.set("search", params.search)
    if (params?.sort) qs.set("sort", params.sort)
    const query = qs.toString() ? `?${qs}` : ""
    return apiFetch(`/products${query}`)
}

export async function getProduct(id: string): Promise<Product> {
    return apiFetch(`/products/${id}`)
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function signUp(email: string, password: string, fullName?: string) {
    return apiFetch<{ user_id: string; email: string; message: string }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, full_name: fullName }),
    })
}

export async function signIn(email: string, password: string) {
    const data = await apiFetch<{
        access_token: string
        refresh_token: string
        token_type: string
        user: { id: string; email: string; full_name: string }
    }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    })

    // Persist tokens to localStorage
    if (typeof window !== "undefined") {
        localStorage.setItem("access_token", data.access_token)
        localStorage.setItem("refresh_token", data.refresh_token)
        localStorage.setItem("user", JSON.stringify(data.user))
    }

    return data
}

export function signOut() {
    if (typeof window !== "undefined") {
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
        localStorage.removeItem("user")
    }
}

export function getCurrentUser(): { id: string; email: string; full_name: string } | null {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem("user")
    return user ? JSON.parse(user) : null
}

// ── Cart ──────────────────────────────────────────────────────────────────────

export async function getCart(): Promise<Cart> {
    return apiFetch("/cart")
}

export async function addToCart(product_id: string, quantity = 1): Promise<Cart> {
    const res = await apiFetch<Cart>("/cart/items", {
        method: "POST",
        body: JSON.stringify({ product_id, quantity }),
    })
    if (typeof window !== "undefined") window.dispatchEvent(new Event("cartUpdated"))
    return res
}

export async function updateCartItem(item_id: string, quantity: number): Promise<Cart> {
    const res = await apiFetch<Cart>(`/cart/items/${item_id}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
    })
    if (typeof window !== "undefined") window.dispatchEvent(new Event("cartUpdated"))
    return res
}

export async function removeCartItem(item_id: string): Promise<Cart> {
    const res = await apiFetch<Cart>(`/cart/items/${item_id}`, { method: "DELETE" })
    if (typeof window !== "undefined") window.dispatchEvent(new Event("cartUpdated"))
    return res
}

export async function clearCart(): Promise<{ message: string }> {
    const res = await apiFetch<{ message: string }>("/cart", { method: "DELETE" })
    if (typeof window !== "undefined") window.dispatchEvent(new Event("cartUpdated"))
    return res
}

// ── Orders ────────────────────────────────────────────────────────────────────

export async function createOrder(shipping_address: ShippingAddress) {
    return apiFetch<{ order_id: string; total_amount: number; status: string; message: string }>(
        "/orders",
        { method: "POST", body: JSON.stringify({ shipping_address }) }
    )
}

export async function getOrders(): Promise<{ orders: Order[] }> {
    return apiFetch("/orders")
}

export async function getOrder(id: string): Promise<Order> {
    return apiFetch(`/orders/${id}`)
}

// ── Reviews ───────────────────────────────────────────────────────────────────

export async function getReviews(product_id: string): Promise<{
    product_id: string
    average_rating: number
    review_count: number
    reviews: Review[]
}> {
    return apiFetch(`/reviews/${product_id}`)
}

export async function postReview(product_id: string, rating: number, body?: string) {
    return apiFetch(`/reviews/${product_id}`, {
        method: "POST",
        body: JSON.stringify({ rating, body }),
    })
}

export async function deleteReview(review_id: string) {
    return apiFetch(`/reviews/${review_id}`, { method: "DELETE" })
}
