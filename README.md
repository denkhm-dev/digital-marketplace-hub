# 🛍️ Digital Marketplace Hub

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://digital-marketplace-hub.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Sanity](https://img.shields.io/badge/Sanity-4.10.1-orange?style=flat-square&logo=sanity)](https://sanity.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

A modern, feature-rich digital marketplace built with Next.js 15, Sanity CMS, and Tailwind CSS. This application provides a complete e-commerce experience with advanced filtering, intelligent search, and comprehensive product management capabilities.

## ✨ Features

### 🎯 Core Functionality
- **Product Catalog**: Complete product browsing and management system
- **Advanced Filtering**: Filter by category, price range, and availability
- **Intelligent Search**: Real-time search across product titles and descriptions
- **Smart Sorting**: Multiple sorting options (price, title, date)
- **Product Details**: Comprehensive product pages with related items
- **Responsive Design**: Mobile-first design optimized for all devices

### 🛠️ Technical Features
- **TypeScript**: Full type safety throughout the application
- **Image Optimization**: Optimized images with Next.js Image component
- **SEO Optimized**: Meta tags and structured data for better search visibility
- **Performance**: Built with Next.js 15 and Turbopack for fast development
- **Content Management**: Full CRUD operations through Sanity Studio
- **Live Updates**: Real-time content updates with Sanity Live

### 🎨 User Experience
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Category Icons**: Visual category representation with emojis
- **Price Ranges**: Predefined price range filters for easy browsing
- **Loading States**: Smooth loading animations and suspense boundaries
- **Error Handling**: Comprehensive error handling and fallbacks

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15.5.4 | React framework with App Router |
| **React** | 19.1.0 | UI library |
| **TypeScript** | 5.0 | Type safety and development experience |
| **Sanity** | 4.10.1 | Headless CMS for content management |
| **Tailwind CSS** | 4.0 | Utility-first CSS framework |
| **Styled Components** | 6.1.19 | CSS-in-JS styling solution |
| **ESLint** | 9.0 | Code linting and quality |
| **Turbopack** | - | Fast development bundler |

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have:
- [Node.js](https://nodejs.org/) (version 18.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A [Sanity](https://www.sanity.io/) account

### 1. Clone the Repository

```bash
git clone https://github.com/denkhm-dev/digital-marketplace-hub.git
cd digital-marketplace-hub
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```bash
cp env.example .env.local
```

Edit `.env.local` with your Sanity configuration:

```env
# Required Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-09-26

# Required for write operations (seeding, content management)
SANITY_API_TOKEN=your_api_token_here
```

**Getting Your Sanity Credentials:**

1. **Project ID & Dataset**:
   - Visit [sanity.io/manage](https://sanity.io/manage)
   - Select your project
   - Copy Project ID and Dataset name

2. **API Token**:
   - In your project dashboard, go to "API" tab
   - Create new token with "Editor" permissions
   - Copy the token to `.env.local`

### 4. Test Your Connection

```bash
npm run test:sanity
```

This verifies your Sanity connection and permissions.

### 5. Seed Sample Data (Optional)

Populate your marketplace with 10 sample products:

```bash
# JavaScript version
npm run seed

# TypeScript version (recommended)
npm run seed:ts
```

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 7. Access Sanity Studio

Navigate to [http://localhost:3000/studio](http://localhost:3000/studio) to manage your content.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run seed` | Seed database with sample products (JS) |
| `npm run seed:ts` | Seed database with sample products (TS) |
| `npm run test:sanity` | Test Sanity connection and permissions |

## 🏗️ Project Structure

```
src/
├── app/                           # Next.js App Router
│   ├── globals.css               # Global styles and Tailwind imports
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Home page with marketplace explorer
│   ├── product/
│   │   └── [slug]/
│   │       └── page.tsx          # Dynamic product detail pages
│   └── studio/
│       └── [[...tool]]/
│           └── page.tsx          # Sanity Studio integration
├── components/                   # React components
│   ├── CategoryFilter.tsx        # Category filtering with emojis
│   ├── Header.tsx                # Marketplace banner and navigation
│   ├── PriceRangeFilter.tsx      # Price range filtering
│   ├── ProductCard.tsx           # Product card component
│   ├── ProductDetail.tsx         # Detailed product view
│   ├── ProductListing.tsx        # Main marketplace grid
│   ├── RelatedProducts.tsx       # Related products section
│   ├── SearchBar.tsx             # Intelligent search functionality
│   ├── SortOptions.tsx           # Advanced sorting options
│   └── index.ts                  # Component exports
├── constants/                    # Application constants
│   └── index.ts                  # Price ranges, category icons, sort options
├── helpers/                      # Utility functions
│   └── index.ts                  # Helper functions
├── interfaces/                   # TypeScript type definitions
│   ├── product.interface.ts      # Product-related interfaces
│   ├── sort-options.t.ts         # Sorting option types
│   └── index.ts                  # Interface exports
├── lib/                          # Business logic and data fetching
│   └── products.ts               # Product data fetching and processing
└── sanity/                       # Sanity CMS configuration
    ├── env.ts                    # Environment variable handling
    ├── lib/                      # Sanity utilities
    │   ├── client.ts             # Sanity client configuration
    │   ├── image.ts              # Image URL builder
    │   └── live.ts               # Live preview configuration
    ├── schemaTypes/              # Content schemas
    │   ├── index.ts              # Schema exports
    │   └── product.ts            # Product schema definition
    └── structure.ts              # Studio structure configuration
```

## 🎨 Content Management

### Product Categories

The marketplace supports 8 main categories with visual indicators:

| Category | Icon | Description |
|----------|------|-------------|
| Electronics | 🔌 | Tech gadgets and devices |
| Fashion | 👕 | Clothing and accessories |
| Home & Garden | 🏠 | Home improvement and gardening |
| Sports & Fitness | ⚽ | Athletic equipment and gear |
| Books & Media | 📚 | Books, magazines, and media |
| Beauty & Wellness | 💄 | Cosmetics and wellness products |
| Toys & Games | 🧸 | Children's toys and games |
| Other Categories | 🎯 | Miscellaneous items |

### Price Range Filters

Predefined price ranges for easy filtering:
- Under $25
- $25 - $50
- $50 - $100
- $100 - $200
- Over $200

### Adding Products

1. Navigate to `/studio` in your browser
2. Click "Create" → "Product"
3. Fill in the required fields:
   - **Title**: Product name
   - **Description**: Detailed product description
   - **Image**: Upload product image with alt text
   - **Category**: Select from predefined categories
   - **Price**: Set product price (number)
   - **Availability**: Toggle product availability
   - **Slug**: Auto-generated URL-friendly identifier

## 🌱 Sample Data Seeding

The project includes comprehensive seeding scripts to populate your marketplace with sample products.

### Sample Products Included

The seeding script creates 10 diverse products across all categories:

| # | Product | Category | Price | Stock |
|---|---------|----------|-------|-------|
| 1 | Wireless Bluetooth Headphones | Electronics | $199.99 | ✅ |
| 2 | Organic Cotton T-Shirt | Fashion | $29.99 | ✅ |
| 3 | Smart Home Garden Kit | Home & Garden | $149.99 | ✅ |
| 4 | Yoga Mat Premium | Sports & Fitness | $79.99 | ✅ |
| 5 | JavaScript Mastery Guide | Books & Media | $49.99 | ✅ |
| 6 | Natural Skincare Set | Beauty & Wellness | $89.99 | ✅ |
| 7 | Educational Building Blocks | Toys & Games | $59.99 | ✅ |
| 8 | Portable Bluetooth Speaker | Electronics | $89.99 | ✅ |
| 9 | Minimalist Desk Lamp | Home & Garden | $69.99 | ❌ |
| 10 | Running Shoes Athletic | Sports & Fitness | $129.99 | ✅ |

### Seeding Features

- **Realistic Data**: High-quality descriptions and pricing
- **Mixed Availability**: Some products out of stock for testing filters
- **Diverse Categories**: Products span all available categories
- **Placeholder Images**: Products created with placeholder image references
- **Error Handling**: Comprehensive error handling and logging
- **Type Safety**: TypeScript version with full type checking

For detailed seeding instructions, see [SANITY_SEEDING_GUIDE.md](./SANITY_SEEDING_GUIDE.md).

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com/)
3. Add your environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
   - `SANITY_API_TOKEN` (for write operations)
4. Deploy!

**Live Demo**: [https://digital-marketplace-hub.vercel.app/](https://digital-marketplace-hub.vercel.app/)

### Deploy to Other Platforms

The application can be deployed to any platform that supports Next.js:

- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Full-stack deployment with CI/CD
- **Railway**: Simple deployment with environment management
- **DigitalOcean App Platform**: Container-based deployment

## 🔧 Configuration

### Sanity Configuration

Key configuration files:

- **`sanity.config.ts`**: Main Sanity configuration
- **`sanity/schemaTypes/product.ts`**: Product schema definition
- **`sanity/structure.ts`**: Studio structure and navigation

### Next.js Configuration

- **`next.config.ts`**: Image domains, build settings
- **`tsconfig.json`**: TypeScript configuration
- **`tailwind.config.js`**: Tailwind CSS configuration

## 🐛 Troubleshooting

### Common Issues

**Build Errors with Turbopack**
- Production builds use standard Next.js bundler (not Turbopack)
- Turbopack is only used in development for faster builds
- If you encounter Turbopack issues, they only affect development

**Sanity Connection Issues**
- Verify your environment variables are correct
- Test connection with `npm run test:sanity`
- Check that your Sanity project is active
- Ensure your dataset exists and is accessible

**Image Loading Issues**
- Verify Sanity CDN configuration in `next.config.ts`
- Check image asset references in your products
- Ensure proper image optimization settings

**Seeding Issues**
- Ensure `SANITY_API_TOKEN` has Editor permissions
- Check that all environment variables are set
- Verify network connection and Sanity service status

## 📝 Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID | Yes | `abc123def` |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | Yes | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version | No | `2025-09-26` |
| `SANITY_API_TOKEN` | API token for write operations | Yes* | `sk1234...` |

*Required for content management and seeding operations

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed
- Follow the existing code style

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Sanity](https://www.sanity.io/) for the powerful headless CMS
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vercel](https://vercel.com/) for hosting and deployment platform
- [Turbopack](https://turbo.build/pack) for fast development builds

## 📞 Support

If you need help:

1. Check the [troubleshooting section](#-troubleshooting)
2. Review the [SANITY_SEEDING_GUIDE.md](./SANITY_SEEDING_GUIDE.md)
3. Verify your environment variables
4. Test your connection with `npm run test:sanity`
5. Check [Sanity documentation](https://www.sanity.io/docs) for API changes

---

**Happy coding! 🎉 Build amazing digital marketplaces with confidence!**