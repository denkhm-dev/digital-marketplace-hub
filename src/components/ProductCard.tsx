"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { generateMediaUrl } from "@/lib/products";

import { MarketplaceItem } from "@/interfaces";

interface ExperienceCardProps {
  item: MarketplaceItem;
}

export default function ExperienceCard({ item }: ExperienceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const mediaUrl = generateMediaUrl(item.image);

  return (
    <Link
      href={`/product/${item.slug.current}`}
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={mediaUrl}
          alt={item.image.alt || item.title}
          fill
          className={`object-cover transition-transform duration-300 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        {!item.availability && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <div className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
              Out of Stock
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
            <span className="text-xs font-medium text-gray-700 capitalize">
              {item.category.replace("-", " ")}
            </span>
          </div>
        </div>

        {/* Quick Actions */}
        <div
          className={`absolute top-3 right-3 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          <button className="bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors duration-200">
            <svg
              className="h-4 w-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-200">
          {item.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">
              ${item.price.toFixed(2)}
            </span>
            <div className="flex items-center space-x-1 mt-1">
              <div
                className={`w-2 h-2 rounded-full ${
                  item.availability ? "bg-green-500" : "bg-red-500"
                }`}
              ></div>
              <span
                className={`text-xs font-medium ${
                  item.availability ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.availability ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>

          <button
            disabled={!item.availability}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
              item.availability
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow-md hover:shadow-lg"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {item.availability ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </Link>
  );
}