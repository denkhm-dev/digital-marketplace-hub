#!/usr/bin/env node

import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
import * as path from 'path'

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env.local') })

// Types
interface ProductData {
  title: string
  description: string
  category: string
  price: number
  availability: boolean
  imageUrl: string
  imageAlt: string
}

interface SanityImage {
  _type: 'image'
  asset: {
    _type: 'reference'
    _ref: string
  }
  alt: string
}

// Sanity client configuration
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-09-26',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

// Sample product data
const sampleProducts: ProductData[] = [
  {
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    category: 'electronics',
    price: 199.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
    imageAlt: 'Black wireless headphones on white background'
  },
  {
    title: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt. Soft, breathable fabric perfect for everyday wear. Available in multiple colors.',
    category: 'clothing',
    price: 29.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop',
    imageAlt: 'White cotton t-shirt on hanger'
  },
  {
    title: 'Smart Home Garden Kit',
    description: 'Complete smart gardening solution with automated watering, LED grow lights, and soil monitoring. Perfect for growing herbs and vegetables indoors.',
    category: 'home-garden',
    price: 149.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
    imageAlt: 'Indoor herb garden with LED lights'
  },
  {
    title: 'Yoga Mat Premium',
    description: 'High-quality non-slip yoga mat with excellent cushioning and grip. Made from eco-friendly materials. Perfect for all yoga practices.',
    category: 'sports',
    price: 79.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    imageAlt: 'Purple yoga mat rolled up'
  },
  {
    title: 'JavaScript Mastery Guide',
    description: 'Comprehensive guide to modern JavaScript development. Covers ES6+, React, Node.js, and advanced programming concepts. Perfect for developers.',
    category: 'books',
    price: 49.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
    imageAlt: 'Open programming book with code examples'
  },
  {
    title: 'Natural Skincare Set',
    description: 'Complete natural skincare routine with cleanser, moisturizer, and serum. Made with organic ingredients and essential oils. Suitable for all skin types.',
    category: 'beauty',
    price: 89.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=600&fit=crop',
    imageAlt: 'Natural skincare products on marble surface'
  },
  {
    title: 'Educational Building Blocks',
    description: 'STEM-focused building blocks that teach engineering concepts through play. Compatible with major building block systems. Ages 6-12.',
    category: 'toys',
    price: 59.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    imageAlt: 'Colorful building blocks arranged in creative structure'
  },
  {
    title: 'Portable Bluetooth Speaker',
    description: 'Compact wireless speaker with 360-degree sound, waterproof design, and 12-hour battery life. Perfect for outdoor adventures and parties.',
    category: 'electronics',
    price: 89.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop',
    imageAlt: 'Small blue portable speaker on wooden table'
  },
  {
    title: 'Minimalist Desk Lamp',
    description: 'Sleek LED desk lamp with adjustable brightness and color temperature. USB charging port and touch controls. Perfect for home office.',
    category: 'home-garden',
    price: 69.99,
    availability: false,
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    imageAlt: 'Modern white desk lamp with adjustable arm'
  },
  {
    title: 'Running Shoes Athletic',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper. Designed for comfort and performance on all terrains.',
    category: 'sports',
    price: 129.99,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
    imageAlt: 'White and blue running shoes on wooden floor'
  }
]

// Function to create a product without image (image field will be omitted)
function createProductWithoutImage(): null {
  return null
}

// Function to create a product in Sanity
async function createProduct(productData: ProductData) {
  try {
    // Create the product document without image
    const product = {
      _type: 'product',
      title: productData.title,
      description: productData.description,
      category: productData.category,
      price: productData.price,
      availability: productData.availability,
      slug: {
        _type: 'slug',
        current: productData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      }
      // Note: image field is omitted - you can add images later in Sanity Studio
    }

    const result = await client.create(product)
    console.log(`✅ Created product: ${productData.title} (ID: ${result._id}) - No image (add in Sanity Studio)`)
    return result
  } catch (error) {
    console.error(`❌ Error creating product ${productData.title}:`, error instanceof Error ? error.message : 'Unknown error')
    return null
  }
}

// Main function to seed products
async function seedProducts(): Promise<void> {
  console.log('🌱 Starting to seed products in Sanity (without images)...')
  console.log(`📊 Project ID: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}`)
  console.log(`📊 Dataset: ${process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'}`)
  console.log('📸 Note: Products will be created WITHOUT images - you can add images later in Sanity Studio')
  
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    console.error('❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID in environment variables')
    process.exit(1)
  }

  if (!process.env.SANITY_API_TOKEN) {
    console.warn('⚠️  Missing SANITY_API_TOKEN - you may need this for write operations')
  }

  const results = []
  
  for (const productData of sampleProducts) {
    const result = await createProduct(productData)
    results.push(result)
    
    // Add a small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500))
  }

  const successful = results.filter(r => r !== null).length
  const failed = results.filter(r => r === null).length
  
  console.log('\n📈 Seeding Summary:')
  console.log(`✅ Successfully created: ${successful} products`)
  console.log(`❌ Failed to create: ${failed} products`)
  
  if (successful > 0) {
    console.log('\n🎉 Products have been seeded successfully!')
    console.log('📸 Products created without images - add images in Sanity Studio')
    console.log('🌐 You can now view them in your Sanity Studio or your Next.js app.')
  }
}

// Run the seeding function
if (require.main === module) {
  seedProducts().catch(error => {
    console.error('💥 Fatal error during seeding:', error)
    process.exit(1)
  })
}

export { seedProducts, sampleProducts }
