"use client";

import { useState, useEffect } from "react";

interface IntelligentSearchProps {
  searchQuery: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
}

export default function IntelligentSearch({
  searchQuery,
  onQueryChange,
  placeholder = "Search digital experiences...",
}: IntelligentSearchProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = (query: string) => {
    onQueryChange(query);
    if (query.trim()) {
      const updated = [
        query,
        ...recentSearches.filter((s) => s !== query),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
    }
  };

  const clearSearch = () => {
    onQueryChange("");
    setIsFocused(false);
  };

  return (
    <div className="relative w-full max-w-lg">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg
            className={`h-5 w-5 transition-colors duration-200 ${
              isFocused ? "text-indigo-500" : "text-gray-400"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className={`block w-full pl-12 pr-12 py-3 border rounded-xl leading-5 bg-white placeholder-gray-500 shadow-sm transition-all duration-300 ${
            isFocused
              ? "border-indigo-500 ring-2 ring-indigo-200 focus:ring-indigo-500"
              : "border-gray-300 hover:border-gray-400"
          }`}
          placeholder={placeholder}
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Recent Searches Dropdown */}
      {isFocused && recentSearches.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
          <div className="p-2">
            <div className="text-xs font-medium text-gray-500 px-2 py-1">
              Recent searches
            </div>
            {recentSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => handleSearch(search)}
                className="w-full text-left px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-150"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
