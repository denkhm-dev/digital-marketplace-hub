import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'

import { MarketplaceItem } from '@/interfaces'

export async function fetchMarketplaceItems(): Promise<MarketplaceItem[]> {
  const query = `*[_type == "product"] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const items: MarketplaceItem[] = await client.fetch(query)
    // Filter out items without valid images
    return items.filter((item: MarketplaceItem) => item.image && item.image.asset && item.image.asset._ref)
  } catch (error) {
    console.error('Error fetching marketplace items:', error)
    return []
  }
}

export async function fetchMarketplaceItem(slug: string): Promise<MarketplaceItem | null> {
  const query = `*[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const item: MarketplaceItem | null = await client.fetch(query, { slug })
    return item
  } catch (error) {
    console.error('Error fetching marketplace item:', error)
    return null
  }
}

export async function fetchSimilarItems(currentItemId: string, category: string, limit: number = 4): Promise<MarketplaceItem[]> {
  const query = `*[_type == "product" && category == $category && _id != $currentItemId] | order(_createdAt desc) [0...$limit] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const items: MarketplaceItem[] = await client.fetch(query, { 
      category, 
      currentItemId, 
      limit 
    })
    return items.filter(item => item.image && item.image.asset && item.image.asset._ref)
  } catch (error) {
    console.error('Error fetching similar items:', error)
    return []
  }
}

export function generateMediaUrl(image: MarketplaceItem['image']) {
  // Handle cases where image asset reference is missing or malformed
  if (!image || !image.asset || !image.asset._ref) {
    return '/placeholder-image.svg' // Fallback placeholder
  }
  
  try {
    const url = urlFor(image).url()
    return url
  } catch (error) {
    console.warn('Error generating media URL:', error)
    return '/placeholder-image.svg' // Fallback placeholder
  }
}
