"use client";

import Image from "next/image";
import { useState } from "react";

import { generateMediaUrl } from "@/lib/products";

import { MarketplaceItem } from "@/interfaces";

interface ExperienceDetailProps {
  item: MarketplaceItem;
}

export default function ExperienceDetail({ item }: ExperienceDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const mediaUrl = generateMediaUrl(item.image);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
        {/* Enhanced Media Section */}
        <div className="relative">
          <div className="relative h-[50vh] lg:h-[70vh] w-full rounded-2xl overflow-hidden">
            <Image
              src={mediaUrl}
              alt={item.image.alt || item.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {!item.availability && (
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-2xl">
                <div className="bg-red-500 text-white px-6 py-3 rounded-full font-bold text-lg">
                  Out of Stock
                </div>
              </div>
            )}
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2 shadow-lg">
              <span className="text-sm font-semibold text-gray-700 capitalize">
                {item.category.replace("-", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* Enhanced Information Section */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Item Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {item.title}
            </h1>

            {/* Price */}
            <div className="mb-8">
              <span className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ${item.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                About This Experience
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                {item.description}
              </p>
            </div>

            {/* Availability Status */}
            <div className="mb-8">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-4 h-4 rounded-full ${
                    item.availability ? "bg-green-500" : "bg-red-500"
                  }`}
                ></div>
                <span
                  className={`text-lg font-semibold ${
                    item.availability ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {item.availability
                    ? "✅ Available Now"
                    : "❌ Currently Unavailable"}
                </span>
              </div>
            </div>
          </div>

          {/* Enhanced Action Buttons */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4 mb-6">
              <label
                htmlFor="quantity"
                className="text-sm font-medium text-gray-700"
              >
                Quantity:
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors duration-200"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300 font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors duration-200"
                >
                  +
                </button>
              </div>
            </div>

            <button
              disabled={!item.availability}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 ${
                item.availability
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {item.availability ? `🛒 Add ${quantity} to Cart` : "Out of Stock"}
            </button>

            <button
              disabled={!item.availability}
              className={`w-full py-4 px-6 rounded-xl font-semibold border-2 transition-all duration-200 ${
                item.availability
                  ? "border-indigo-600 text-indigo-600 hover:bg-indigo-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  : "border-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {item.availability ? "💖 Add to Wishlist" : "Unavailable"}
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Additional Details */}
      <div className="border-t bg-gradient-to-r from-indigo-50 to-purple-50 px-8 lg:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🚚</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-sm text-gray-600">On orders over $50</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">↩️</div>
              <h3 className="font-bold text-gray-900 mb-2">Easy Returns</h3>
              <p className="text-sm text-gray-600">30-day return policy</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🎧</div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">Always here to help</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
