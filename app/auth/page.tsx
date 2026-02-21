"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { signIn, signUp, getCurrentUser } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Loader2 } from "lucide-react"

export default function AuthPage() {
    const router = useRouter()
    const [isLogin, setIsLogin] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    // Form fields
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [fullName, setFullName] = useState("")

    // Redirect if already logged in
    useEffect(() => {
        const user = getCurrentUser()
        if (user) {
            router.push("/")
        }
    }, [router])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            if (isLogin) {
                await signIn(email, password)
                router.push("/")
                // Force a hard reload to update navbar state across the app
                window.location.href = "/"
            } else {
                await signUp(email, password, fullName)
                // Auto-login after signup
                await signIn(email, password)
                window.location.href = "/"
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Authentication failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Navbar />
            <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-spice-cream/30 px-6 py-12">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-spice-earth/10 p-8">
                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl font-semibold text-spice-dark mb-2">
                            {isLogin ? "Welcome Back" : "Create Account"}
                        </h1>
                        <p className="text-spice-earth text-sm">
                            {isLogin
                                ? "Sign in to access your orders and wishlist."
                                : "Join us to shop the finest authentic spices."}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-spice-dark">Full Name</label>
                                <Input
                                    required
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="John Doe"
                                    className="bg-spice-cream/20 border-spice-earth/20 focus:border-spice-red"
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-spice-dark">Email</label>
                            <Input
                                required
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="john@example.com"
                                className="bg-spice-cream/20 border-spice-earth/20 focus:border-spice-red"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-spice-dark">Password</label>
                            <Input
                                required
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="bg-spice-cream/20 border-spice-earth/20 focus:border-spice-red"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-spice-red bg-spice-red/10 p-3 rounded-lg">
                                {error}
                            </p>
                        )}

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-spice-dark hover:bg-spice-red text-white py-6 mt-4"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : isLogin ? "Sign In" : "Create Account"}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin)
                                setError(null)
                            }}
                            className="text-sm text-spice-earth hover:text-spice-red hover:underline"
                        >
                            {isLogin
                                ? "Don't have an account? Sign up"
                                : "Already have an account? Sign in"}
                        </button>
                    </div>
                </div>
            </main>
        </>
    )
}
