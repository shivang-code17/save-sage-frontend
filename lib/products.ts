export interface Product {
  id: string
  name: string
  price: number
  weight: string
  rating: number
  reviewCount: number
  imageSrc: string
  category: "powders" | "whole" | "blends"
  description: string
  isNew?: boolean
  isBestseller?: boolean
}

export const products: Product[] = [
  {
    id: "kashmiri-chilli",
    name: "Kashmiri Chilli Powder",
    price: 250,
    weight: "250g pack",
    rating: 4.8,
    reviewCount: 124,
    imageSrc: "/images/kashmiri-chilli.jpg",
    category: "powders",
    description: "Vibrant red, mild heat with rich color. Perfect for curries and tandoori dishes.",
    isBestseller: true,
  },
  {
    id: "turmeric-powder",
    name: "Organic Turmeric Powder",
    price: 180,
    weight: "200g pack",
    rating: 4.9,
    reviewCount: 256,
    imageSrc: "/images/turmeric-powder.jpg",
    category: "powders",
    description: "High curcumin content, stone-ground from Lakadong turmeric roots.",
    isBestseller: true,
  },
  {
    id: "garam-masala",
    name: "Garam Masala Blend",
    price: 320,
    weight: "150g pack",
    rating: 4.7,
    reviewCount: 89,
    imageSrc: "/images/garam-masala.jpg",
    category: "blends",
    description: "Traditional North Indian blend with 12 aromatic spices.",
  },
  {
    id: "cumin-seeds",
    name: "Whole Cumin Seeds",
    price: 140,
    weight: "200g pack",
    rating: 4.6,
    reviewCount: 167,
    imageSrc: "/images/cumin-seeds.jpg",
    category: "whole",
    description: "Earthy, nutty flavor. Essential for tempering and dry roasting.",
  },
  {
    id: "coriander-powder",
    name: "Coriander Powder",
    price: 120,
    weight: "200g pack",
    rating: 4.5,
    reviewCount: 98,
    imageSrc: "/images/coriander-powder.jpg",
    category: "powders",
    description: "Fresh, citrusy notes. Freshly ground from whole seeds.",
    isNew: true,
  },
  {
    id: "cardamom-pods",
    name: "Green Cardamom Pods",
    price: 450,
    weight: "100g pack",
    rating: 4.9,
    reviewCount: 203,
    imageSrc: "/images/cardamom-pods.jpg",
    category: "whole",
    description: "Premium Elettaria pods from Kerala. Intensely aromatic.",
    isBestseller: true,
  },
  {
    id: "black-pepper",
    name: "Tellicherry Black Pepper",
    price: 280,
    weight: "150g pack",
    rating: 4.7,
    reviewCount: 145,
    imageSrc: "/images/black-pepper.jpg",
    category: "whole",
    description: "Large, bold peppercorns with complex heat and fruity undertones.",
  },
  {
    id: "saffron",
    name: "Kashmiri Saffron Threads",
    price: 1200,
    weight: "2g pack",
    rating: 5.0,
    reviewCount: 67,
    imageSrc: "/images/saffron-threads.jpg",
    category: "whole",
    description: "Grade A Mongra saffron. Deep red threads with exceptional aroma.",
    isNew: true,
  },
]

export const categories = [
  { id: "all", label: "All Spices" },
  { id: "powders", label: "Powders" },
  { id: "whole", label: "Whole Spices" },
  { id: "blends", label: "Blends" },
] as const
