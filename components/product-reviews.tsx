"use client"

import { useState, useEffect } from "react"
import { Star, Loader2, Send } from "lucide-react"
import { getReviews, postReview, getCurrentUser, type Review } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { formatDistanceToNow } from "date-fns"

interface ProductReviewsProps {
    productId: string
    rating: number
    reviewCount: number
}

export function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
    const [reviews, setReviews] = useState<Review[]>([])
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<{ id: string; full_name: string } | null>(null)

    // Form state
    const [newRating, setNewRating] = useState(5)
    const [hoverRating, setHoverRating] = useState(0)
    const [newBody, setNewBody] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [hasReviewed, setHasReviewed] = useState(false)

    const fetchReviews = async () => {
        try {
            const data = await getReviews(productId)
            setReviews(data.reviews)

            const currentUser = getCurrentUser()
            setUser(currentUser)
            if (currentUser && data.reviews.some(r => r.user_id === currentUser.id)) {
                setHasReviewed(true)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchReviews()
    }, [productId])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) return
        setError(null)
        setSubmitting(true)

        try {
            await postReview(productId, newRating, newBody)
            setNewBody("")
            setNewRating(5)
            setHasReviewed(true)
            await fetchReviews() // reload reviews
            // Note: rating and review count on the parent page will only update on full refresh
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to submit review")
        } finally {
            setSubmitting(false)
        }
    }

    const fullStars = Math.floor(rating)

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-spice-earth/50" />
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Summary Header */}
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-white shadow-sm border border-spice-earth/5">
                <div className="text-center md:text-left">
                    <p className="text-5xl font-semibold text-spice-dark">{Number(rating).toFixed(1)}</p>
                    <div className="flex items-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-5 w-5 ${i < fullStars ? "fill-spice-turmeric text-spice-turmeric" : "fill-spice-earth/20 text-spice-earth/20"}`}
                            />
                        ))}
                    </div>
                    <p className="text-sm text-spice-earth mt-2">{reviewCount} reviews</p>
                </div>
            </div>

            {/* Write a Review Section */}
            <div className="bg-spice-cream/50 rounded-2xl p-6 border border-spice-earth/10">
                <h3 className="text-lg font-semibold text-spice-dark mb-4">Write a Review</h3>

                {!user ? (
                    <p className="text-sm text-spice-earth">
                        You must be <a href="/auth" className="text-spice-red hover:underline font-medium">signed in</a> to write a review.
                    </p>
                ) : hasReviewed ? (
                    <p className="text-sm text-spice-earth bg-white p-4 rounded-lg inline-block">
                        You have already reviewed this product. Thank you!
                    </p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
                        {/* Star Rating Input */}
                        <div>
                            <label className="text-sm font-medium text-spice-dark mb-2 block">Rating</label>
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setNewRating(star)}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        className="p-1 transition-transform hover:scale-110 focus:outline-none"
                                    >
                                        <Star
                                            className={`h-8 w-8 transition-colors ${star <= (hoverRating || newRating)
                                                    ? "fill-spice-turmeric text-spice-turmeric"
                                                    : "fill-spice-earth/20 text-spice-earth/20"
                                                }`}
                                        />
                                    </button>
                                ))}
                                <span className="ml-2 text-sm text-spice-earth font-medium">
                                    {newRating} out of 5
                                </span>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-spice-dark mb-2 block">Your Feedback</label>
                            <Textarea
                                value={newBody}
                                onChange={(e) => setNewBody(e.target.value)}
                                placeholder="What did you think about this spice? How did you use it?"
                                className="min-h-[120px] bg-white border-spice-earth/20 focus:border-spice-red resize-y"
                            />
                        </div>

                        {error && <p className="text-sm text-spice-red">{error}</p>}

                        <Button
                            type="submit"
                            disabled={submitting}
                            className="bg-spice-dark hover:bg-spice-red text-white px-8"
                        >
                            {submitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
                            {submitting ? "Submitting..." : "Submit Review"}
                        </Button>
                    </form>
                )}
            </div>

            {/* Reviews List */}
            <div className="space-y-6 mt-8">
                <h3 className="text-xl font-serif font-semibold text-spice-dark border-b border-spice-earth/10 pb-4">
                    Customer Reviews
                </h3>

                {reviews.length === 0 ? (
                    <p className="text-spice-earth text-center py-12 bg-white rounded-xl border border-spice-earth/10 shadow-sm">
                        No reviews yet. Be the first to share your experience!
                    </p>
                ) : (
                    <div className="space-y-4">
                        {reviews.map((review) => (
                            <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm border border-spice-earth/5 transition-all hover:shadow-md">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="font-semibold text-spice-dark text-lg capitalize">
                                            {review.profiles?.full_name || "Anonymous User"}
                                            {review.is_mine && <span className="ml-2 text-xs bg-spice-cream text-spice-earth px-2 py-0.5 rounded-full font-normal">You</span>}
                                        </p>
                                        <p className="text-xs text-spice-earth/60 mt-1">
                                            {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1 bg-spice-cream/30 px-3 py-1 rounded-full border border-spice-earth/10">
                                        <span className="text-sm font-semibold text-spice-dark">{review.rating}</span>
                                        <Star className="h-3 w-3 fill-spice-turmeric text-spice-turmeric" />
                                    </div>
                                </div>
                                {review.body && (
                                    <p className="text-spice-earth leading-relaxed text-sm">
                                        {review.body}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
