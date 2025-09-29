#!/usr/bin/env node

const { createClient } = require('@sanity/client')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../.env.local') })

// Sanity client configuration
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-09-26',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

// Test function to verify Sanity connection
async function testSanityConnection() {
  console.log('🔍 Testing Sanity connection...')
  console.log(`📊 Project ID: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}`)
  console.log(`📊 Dataset: ${process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'}`)
  
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    console.error('❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID in environment variables')
    console.log('💡 Please add your Sanity project ID to .env.local')
    process.exit(1)
  }

  try {
    // Test read access
    console.log('📖 Testing read access...')
    const products = await client.fetch('*[_type == "product"][0...5]')
    console.log(`✅ Read access working - found ${products.length} existing products`)
    
    // Test write access (if token is provided)
    if (process.env.SANITY_API_TOKEN) {
      console.log('✍️  Testing write access...')
      const testDoc = {
        _type: 'test',
        title: 'Connection Test',
        timestamp: new Date().toISOString()
      }
      
      const result = await client.create(testDoc)
      console.log(`✅ Write access working - created test document: ${result._id}`)
      
      // Clean up test document
      await client.delete(result._id)
      console.log('🧹 Cleaned up test document')
    } else {
      console.log('⚠️  No SANITY_API_TOKEN provided - skipping write test')
      console.log('💡 Add SANITY_API_TOKEN to .env.local for full functionality')
    }
    
    console.log('\n🎉 Sanity connection test successful!')
    console.log('🚀 You can now run the seeding script: npm run seed')
    
  } catch (error) {
    console.error('❌ Sanity connection test failed:', error.message)
    
    if (error.message.includes('Unauthorized')) {
      console.log('💡 This might be due to missing or invalid SANITY_API_TOKEN')
    } else if (error.message.includes('Project not found')) {
      console.log('💡 Please check your NEXT_PUBLIC_SANITY_PROJECT_ID')
    } else if (error.message.includes('Dataset not found')) {
      console.log('💡 Please check your NEXT_PUBLIC_SANITY_DATASET')
    }
    
    process.exit(1)
  }
}

// Run the test
if (require.main === module) {
  testSanityConnection().catch(error => {
    console.error('💥 Fatal error during connection test:', error)
    process.exit(1)
  })
}

module.exports = { testSanityConnection }
