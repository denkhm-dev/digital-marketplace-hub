import React from "react";
import { Metadata } from "next";
import Link from "next/link";

import { ExperienceDetail, SimilarExperiences } from "@/components";

import { fetchMarketplaceItem, fetchSimilarItems } from "@/lib/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await fetchMarketplaceItem(slug);

  if (!item) {
    return {
      title: "Experience Not Found",
      description: "The digital experience you are looking for does not exist.",
    };
  }

  return {
    title: `${item.title} - Digital Marketplace Hub`,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      images: [
        {
          url: item.image?.asset?._ref
            ? `/api/image?ref=${item.image.asset._ref}`
            : "/placeholder-image.svg",
          width: 800,
          height: 600,
          alt: item.image?.alt || item.title,
        },
      ],
    },
  };
}

const ExperiencePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const item = await fetchMarketplaceItem(slug);

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-xl p-12 max-w-md mx-4">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Experience not found
          </h1>
          <p className="text-gray-600 mb-8">
            The digital experience you&apos;re looking for doesn&apos;t exist in
            our marketplace.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
          >
            ← Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  // Fetch similar items
  const similarItems = await fetchSimilarItems(item._id, item.category, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 font-medium transition-colors duration-200"
        >
          ← Back to Digital Marketplace
        </Link>
        <ExperienceDetail item={item} />
        <SimilarExperiences items={similarItems} category={item.category} />
      </div>
    </div>
  );
};

export default ExperiencePage;