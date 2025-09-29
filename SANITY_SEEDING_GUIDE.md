# 🎯 Sanity Product Seeding - Complete Setup

I've created a comprehensive solution to populate your Sanity CMS with 10 sample products for your Digital Marketplace Hub.

## 📁 Files Created

### Core Scripts
- **`scripts/seed-products.js`** - JavaScript seeding script
- **`scripts/seed-products.ts`** - TypeScript seeding script with type safety
- **`scripts/test-connection.js`** - Connection testing script
- **`scripts/README.md`** - Comprehensive documentation

### Configuration
- **`env.example`** - Environment variables template
- **Updated `package.json`** - Added seeding scripts and dependencies

## 🚀 Quick Start Guide

### 1. Set Up Environment Variables

Create a `.env.local` file in your project root:

```bash
# Copy the template
cp env.example .env.local
```

Then edit `.env.local` with your actual Sanity credentials:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-09-26
SANITY_API_TOKEN=your_actual_api_token
```

### 2. Test Your Connection

```bash
npm run test:sanity
```

This will verify your Sanity connection and permissions.

### 3. Seed Your Database

```bash
# JavaScript version
npm run seed

# TypeScript version (recommended)
npm run seed:ts
```

## 📊 Sample Products Included

The script creates 10 diverse products across all categories:

| # | Product | Category | Price | Stock |
|---|---------|----------|-------|-------|
| 1 | Wireless Bluetooth Headphones | Electronics | $199.99 | ✅ |
| 2 | Organic Cotton T-Shirt | Clothing | $29.99 | ✅ |
| 3 | Smart Home Garden Kit | Home & Garden | $149.99 | ✅ |
| 4 | Yoga Mat Premium | Sports | $79.99 | ✅ |
| 5 | JavaScript Mastery Guide | Books | $49.99 | ✅ |
| 6 | Natural Skincare Set | Beauty | $89.99 | ✅ |
| 7 | Educational Building Blocks | Toys | $59.99 | ✅ |
| 8 | Portable Bluetooth Speaker | Electronics | $89.99 | ✅ |
| 9 | Minimalist Desk Lamp | Home & Garden | $69.99 | ❌ |
| 10 | Running Shoes Athletic | Sports | $129.99 | ✅ |

## 🔧 Features

### ✨ Smart Design
- **Realistic Data**: High-quality descriptions and pricing
- **Mixed Availability**: Some products out of stock for testing filters
- **Diverse Categories**: Products span all available categories
- **Placeholder Images**: Products created with placeholder image references
- **Manual Image Upload**: Add real images later in Sanity Studio
- **Proper Slugs**: Auto-generated SEO-friendly URLs

### 🛡️ Error Handling
- **Connection Testing**: Verify setup before seeding
- **Rate Limiting**: Built-in delays to avoid API limits
- **Comprehensive Logging**: Detailed success/failure reporting
- **Type Safety**: TypeScript version with full type checking

### 🎨 Visual Elements
- **Placeholder Images**: Products created with placeholder image references
- **Alt Text**: Proper accessibility descriptions for future images
- **Consistent Formatting**: Professional product descriptions

## 🎯 Usage Examples

### Basic Seeding
```bash
npm run seed
```

### TypeScript Version (Recommended)
```bash
npm run seed:ts
```

### Test Connection First
```bash
npm run test:sanity
```

### Custom Products
Edit the `sampleProducts` array in either script to add your own products:

```javascript
const sampleProducts = [
  {
    title: 'Your Custom Product',
    description: 'Your product description...',
    category: 'electronics',
    price: 99.99,
    availability: true,
    imageUrl: 'https://example.com/image.jpg',
    imageAlt: 'Description of the image'
  }
]
```

## 🔍 Troubleshooting

### Common Issues & Solutions

1. **Missing Project ID**
   ```
   ❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID
   ```
   **Solution**: Add your Sanity project ID to `.env.local`

2. **Permission Denied**
   ```
   ❌ Error creating product: Unauthorized
   ```
   **Solution**: Add `SANITY_API_TOKEN` with Editor permissions

3. **Connection Issues**
   ```
   ❌ Network error
   ```
   **Solution**: Check internet connection and Sanity service status

### Getting Your Sanity Credentials

1. **Project ID & Dataset**:
   - Go to [sanity.io/manage](https://sanity.io/manage)
   - Select your project
   - Copy Project ID and Dataset name

2. **API Token**:
   - In your project dashboard
   - Go to "API" tab
   - Create new token with "Editor" permissions
   - Copy the token to `.env.local`

## 📈 Success Indicators

When everything works correctly, you'll see:

```
🌱 Starting to seed products in Sanity (without images)...
📊 Project ID: your_project_id
📊 Dataset: production
📸 Note: Products will be created with placeholder images - you can add real images later in Sanity Studio
✅ Created product: Wireless Bluetooth Headphones (ID: ...) - Image placeholder added
✅ Created product: Organic Cotton T-Shirt (ID: ...) - Image placeholder added
...

📈 Seeding Summary:
✅ Successfully created: 10 products
❌ Failed to create: 0 products

🎉 Products have been seeded successfully!
📸 Products created with placeholder images - add real images in Sanity Studio
🌐 You can now view them in your Sanity Studio or your Next.js app.
```

## 🎉 Next Steps

After successful seeding:

1. **View in Sanity Studio**: Visit your Sanity Studio to see the products
2. **Add Images**: Upload real images for each product in Sanity Studio
3. **Test Your App**: Run `npm run dev` and explore your marketplace
4. **Customize**: Modify products or create additional products
5. **Deploy**: Your changes will be reflected in production

## 🛠️ Advanced Customization

### Real Image Uploads
For actual image uploads instead of placeholders:

```javascript
async function uploadRealImage(imageUrl, alt) {
  const response = await fetch(imageUrl)
  const buffer = await response.arrayBuffer()
  
  return await client.assets.upload('image', Buffer.from(buffer), {
    filename: 'product-image.jpg',
    alt: alt
  })
}
```

### Batch Operations
The script includes rate limiting, but you can adjust delays:

```javascript
// Add delay between requests
await new Promise(resolve => setTimeout(resolve, 500))
```

### Custom Categories
Add new categories by updating both the script and your Sanity schema:

```javascript
// In the script
category: 'your-new-category'

// In sanity/schemaTypes/product.ts
{ title: 'Your New Category', value: 'your-new-category' }
```

## 📚 Documentation

For detailed information, see:
- **`scripts/README.md`** - Comprehensive documentation
- **`env.example`** - Environment variables template
- **Script comments** - Inline documentation in the code

## 🤝 Support

If you need help:
1. Check the troubleshooting section
2. Verify your environment variables
3. Test your connection with `npm run test:sanity`
4. Check Sanity documentation for API changes

---

**Happy seeding! 🌱 Your Digital Marketplace Hub is ready to showcase amazing products!**
