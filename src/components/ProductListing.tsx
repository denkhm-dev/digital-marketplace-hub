"use client";

import { useState, useEffect, useMemo } from "react";

import IntelligentSearch from "./SearchBar";
import TypeSelector from "./CategoryFilter";
import CostRangeSelector from "./PriceRangeFilter";
import AdvancedSorting from "./SortOptions";
import ExperienceCard from "./ProductCard";

import { fetchMarketplaceItems } from "@/lib/products";

import { MarketplaceItem, FilterOrder } from "@/interfaces";

export default function MarketplaceExplorer() {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minCost, setMinCost] = useState<number>();
  const [maxCost, setMaxCost] = useState<number>();
  const [sortOrder, setSortOrder] = useState<FilterOrder>("title-a-z");

  useEffect(() => {
    const loadItems = async () => {
      try {
        const data = await fetchMarketplaceItems();
        setItems(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching marketplace items:", error);
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  // Get unique types and max cost for filters
  const availableTypes = useMemo(() => {
    const uniqueTypes = [
      ...new Set(items.map((item) => item.category)),
    ];
    return uniqueTypes.sort();
  }, [items]);

  const maxCostLimit = useMemo(() => {
    return Math.max(...items.map((item) => item.price), 0);
  }, [items]);

  // Filter and sort items with enhanced logic
  const filteredItems = useMemo(() => {
    const filtered = items.filter((item) => {
      // Enhanced search filter
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Type filter
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(item.category);

      // Cost filter
      const matchesCost =
        (!minCost || item.price >= minCost) &&
        (!maxCost || item.price <= maxCost);

      return matchesSearch && matchesType && matchesCost;
    });

    // Enhanced sorting
    filtered.sort((a, b) => {
      switch (sortOrder) {
        case "price-low-high":
          return a.price - b.price;
        case "price-high-low":
          return b.price - a.price;
        case "title-a-z":
          return a.title.localeCompare(b.title);
        case "title-z-a":
          return b.title.localeCompare(a.title);
        case "newest-first":
          return b._id.localeCompare(a._id); // Using ID as proxy for creation time
        case "oldest-first":
          return a._id.localeCompare(b._id);
        default:
          return 0;
      }
    });

    return filtered;
  }, [items, searchQuery, selectedTypes, minCost, maxCost, sortOrder]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Sort Bar */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex-1">
            <IntelligentSearch searchQuery={searchQuery} onQueryChange={setSearchQuery} />
          </div>
          <div className="flex-shrink-0">
            <AdvancedSorting sortOrder={sortOrder} onSortChange={setSortOrder} />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="lg:w-80 space-y-6">
          <TypeSelector
            types={availableTypes}
            selectedTypes={selectedTypes}
            onTypeChange={setSelectedTypes}
          />

          <CostRangeSelector
            minCost={minCost}
            maxCost={maxCost}
            onMinCostChange={setMinCost}
            onMaxCostChange={setMaxCost}
            maxCostLimit={maxCostLimit}
          />

          {/* Clear Filters Button */}
          {(searchQuery ||
            selectedTypes.length > 0 ||
            minCost ||
            maxCost) && (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTypes([]);
                  setMinCost(undefined);
                  setMaxCost(undefined);
                  setSortOrder("title-a-z");
                }}
                className="w-full px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Items Grid */}
        <div className="flex-1">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing {filteredItems.length} of {items.length} experiences
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
              <div className="text-gray-400 mb-6">
                <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No experiences found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria to find what you&apos;re looking for.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedTypes([])
                  setMinCost(undefined)
                  setMaxCost(undefined)
                  setSortOrder('title-a-z')
                }}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <ExperienceCard key={item._id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}