# Sanity Product Seeding Scripts

This directory contains scripts to populate your Sanity CMS with sample product data for the Digital Marketplace Hub.

## 📁 Files

- `seed-products.js` - JavaScript version of the seeding script
- `seed-products.ts` - TypeScript version with better type safety

## 🚀 Quick Start

### Prerequisites

1. **Environment Variables**: Make sure your `.env.local` file contains:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-09-26
   SANITY_API_TOKEN=your_api_token
   ```

2. **Install Dependencies**: 
   ```bash
   npm install
   ```

### Running the Scripts

#### Option 1: JavaScript Version
```bash
npm run seed
```

#### Option 2: TypeScript Version
```bash
npm run seed:ts
```

#### Option 3: Direct Execution
```bash
# JavaScript
node scripts/seed-products.js

# TypeScript (requires tsx)
npx tsx scripts/seed-products.ts
```

## 📊 Sample Products

The script will create 10 diverse products across different categories:

| Product | Category | Price | Availability |
|---------|----------|-------|--------------|
| Wireless Bluetooth Headphones | Electronics | $199.99 | ✅ Available |
| Organic Cotton T-Shirt | Clothing | $29.99 | ✅ Available |
| Smart Home Garden Kit | Home & Garden | $149.99 | ✅ Available |
| Yoga Mat Premium | Sports | $79.99 | ✅ Available |
| JavaScript Mastery Guide | Books | $49.99 | ✅ Available |
| Natural Skincare Set | Beauty | $89.99 | ✅ Available |
| Educational Building Blocks | Toys | $59.99 | ✅ Available |
| Portable Bluetooth Speaker | Electronics | $89.99 | ✅ Available |
| Minimalist Desk Lamp | Home & Garden | $69.99 | ❌ Out of Stock |
| Running Shoes Athletic | Sports | $129.99 | ✅ Available |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID | ✅ Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | ❌ No (defaults to 'production') |
| `NEXT_PUBLIC_SANITY_API_VERSION` | API version | ❌ No (defaults to '2025-09-26') |
| `SANITY_API_TOKEN` | API token for write operations | ⚠️ Recommended |

### Getting Your Sanity API Token

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Select your project
3. Go to "API" tab
4. Create a new token with "Editor" permissions
5. Add it to your `.env.local` file

## 🎯 Features

- **Diverse Categories**: Products span all available categories
- **Realistic Data**: High-quality descriptions and pricing
- **Mixed Availability**: Some products are out of stock for testing
- **Placeholder Images**: Products created with placeholder image references
- **Manual Image Upload**: You can add real images later in Sanity Studio
- **Error Handling**: Comprehensive error reporting
- **Rate Limiting**: Built-in delays to avoid API limits

## 🔍 Troubleshooting

### Common Issues

1. **Missing Project ID**
   ```
   ❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID in environment variables
   ```
   **Solution**: Add your Sanity project ID to `.env.local`

2. **Permission Denied**
   ```
   ❌ Error creating product: Unauthorized
   ```
   **Solution**: Add `SANITY_API_TOKEN` to your `.env.local` file

3. **Network Issues**
   ```
   ❌ Error creating product: Network error
   ```
   **Solution**: Check your internet connection and Sanity service status

### Debug Mode

To see more detailed logging, you can modify the script to include debug information:

```javascript
const client = createClient({
  // ... other config
  useCdn: false,
  logger: console, // Add this for debug logging
})
```

## 🛠️ Customization

### Adding More Products

Edit the `sampleProducts` array in either script file:

```javascript
const sampleProducts = [
  {
    title: 'Your Product Name',
    description: 'Your product description...',
    category: 'electronics', // Must match schema options
    price: 99.99,
    availability: true,
    imageUrl: 'https://example.com/image.jpg',
    imageAlt: 'Description of the image'
  },
  // ... add more products
]
```

### Modifying Categories

Available categories (must match your Sanity schema):
- `electronics`
- `clothing`
- `home-garden`
- `sports`
- `books`
- `beauty`
- `toys`
- `other`

### Custom Image Handling

The scripts create products with placeholder image references. To add real images:

1. **In Sanity Studio**:
   - Open your project in Sanity Studio
   - Navigate to each product
   - Click on the image field
   - Upload your desired image
   - Add appropriate alt text

2. **Programmatically** (advanced):
   ```javascript
   import { createClient } from '@sanity/client'
   
   async function uploadRealImage(imageUrl, alt) {
     const response = await fetch(imageUrl)
     const buffer = await response.arrayBuffer()
     
     return await client.assets.upload('image', Buffer.from(buffer), {
       filename: 'product-image.jpg',
       alt: alt
     })
   }
   ```

## 📈 Success Indicators

When the script runs successfully, you should see:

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

## 🔄 Re-running the Script

The script can be run multiple times, but it will create duplicate products. To avoid this:

1. **Clear existing products** in Sanity Studio first
2. **Modify the script** to check for existing products
3. **Use unique identifiers** for each product

## 📚 Next Steps

After running the seeding script:

1. **View in Sanity Studio**: Visit your Sanity Studio to see the created products
2. **Test Your App**: Run `npm run dev` and visit your marketplace
3. **Customize**: Modify products, add real images, or create additional products
4. **Deploy**: Your changes will be reflected in your deployed application

## 🤝 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify your environment variables
3. Ensure your Sanity project is properly configured
4. Check the Sanity documentation for API changes

Happy seeding! 🌱
