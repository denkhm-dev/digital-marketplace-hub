import Image from "next/image";
import Link from "next/link";

import { generateMediaUrl } from "@/lib/products";

import { MarketplaceItem } from "@/interfaces";

interface SimilarExperiencesProps {
  items: MarketplaceItem[];
  category: string;
}

export default function SimilarExperiences({
  items,
  category,
}: SimilarExperiencesProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            More {category}
          </h2>
          <p className="text-gray-600">Discover similar digital experiences</p>
        </div>
        <Link
          href={`/?category=${category}`}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => {
          const mediaUrl = generateMediaUrl(item.image);

          return (
            <Link
              key={item._id}
              href={`/product/${item.slug.current}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={mediaUrl}
                  alt={item.image.alt || item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {!item.availability && (
                  <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                    <div className="bg-red-500 text-white px-3 py-1 rounded-full font-semibold text-xs">
                      Out of Stock
                    </div>
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-2 left-2">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                    <span className="text-xs font-medium text-gray-700 capitalize">
                      {item.category.replace("-", " ")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-200">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-gray-900">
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
                    className={`px-3 py-2 rounded-lg font-semibold text-xs transition-all duration-200 ${
                      item.availability
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {item.availability ? "Add" : "Unavailable"}
                  </button>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
