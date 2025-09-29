"use client";

import { useState } from "react";
import { FilterOrder } from "@/interfaces";
import { sortOptions } from "@/constants";

interface AdvancedSortingProps {
  sortOrder: FilterOrder;
  onSortChange: (order: FilterOrder) => void;
}

export default function AdvancedSorting({
  sortOrder,
  onSortChange,
}: AdvancedSortingProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentOption = sortOptions.find(
    (option) => option.value === sortOrder
  );

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <span className="text-lg">{currentOption?.icon}</span>
        <span className="hidden sm:inline">{currentOption?.label}</span>
        <span className="sm:hidden">Sort</span>
        <svg
          className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-20">
          <div className="p-2">
            <div className="text-xs font-medium text-gray-500 px-3 py-2">
              Sort by
            </div>
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onSortChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-3 text-sm rounded-lg transition-all duration-150 ${
                  sortOrder === option.value
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{option.icon}</span>
                  <span>{option.label}</span>
                  {sortOrder === option.value && (
                    <svg
                      className="ml-auto h-4 w-4 text-indigo-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
}
