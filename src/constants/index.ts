import { FilterOrder } from "@/interfaces"

export const presetRanges = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 - $50', min: 25, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: undefined }
  ]

export const typeEmojis: Record<string, string> = {
    'electronics': '🔌',
    'clothing': '👕',
    'home-garden': '🏠',
    'sports': '⚽',
    'books': '📚',
    'beauty': '💄',
    'toys': '🧸',
    'other': '🎯'
}

export const typeLabels: Record<string, string> = {
    'electronics': '🔌 Electronics',
    'clothing': '👕 Fashion',
    'home-garden': '🏠 Home & Garden',
    'sports': '⚽ Sports & Fitness',
    'books': '📚 Books & Media',
    'beauty': '💄 Beauty & Wellness',
    'toys': '🧸 Toys & Games',
    'other': '🎯 Other Categories'
}

export const sortOptions = [
    { value: 'price-low-high' as FilterOrder, label: '💰 Price: Low to High', icon: '📈' },
    { value: 'price-high-low' as FilterOrder, label: '💎 Price: High to Low', icon: '📉' },
    { value: 'title-a-z' as FilterOrder, label: '🔤 Title: A to Z', icon: 'A' },
    { value: 'title-z-a' as FilterOrder, label: '🔤 Title: Z to A', icon: 'Z' },
    { value: 'newest-first' as FilterOrder, label: '🆕 Newest First', icon: '✨' },
    { value: 'oldest-first' as FilterOrder, label: '⏰ Oldest First', icon: '🕰️' },
]