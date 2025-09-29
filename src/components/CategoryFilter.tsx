"use client";

import { typeLabels } from "@/constants";
import { useState } from "react";

interface TypeSelectorProps {
  types: string[];
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
}

export default function TypeSelector({
  types,
  selectedTypes,
  onTypeChange,
}: TypeSelectorProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleTypes = showAll ? types : types.slice(0, 6);

  const handleTypeToggle = (type: string) => {
    const isSelected = selectedTypes.includes(type);
    if (isSelected) {
      onTypeChange(selectedTypes.filter((t) => t !== type));
    } else {
      onTypeChange([...selectedTypes, type]);
    }
  };

  const clearAllTypes = () => {
    onTypeChange([]);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Experience Types
        </h3>
        {selectedTypes.length > 0 && (
          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
            {selectedTypes.length} selected
          </span>
        )}
      </div>

      <div className="space-y-3">
        {visibleTypes.map((type) => {
          const isSelected = selectedTypes.includes(type);

          return (
            <label
              key={type}
              className="flex items-center group cursor-pointer"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleTypeToggle(type)}
                  className="sr-only"
                />
                <div
                  className={`w-5 h-5 border-2 rounded-md transition-all duration-200 flex items-center justify-center ${
                    isSelected
                      ? "bg-indigo-600 border-indigo-600"
                      : "border-gray-300 group-hover:border-indigo-400"
                  }`}
                >
                  {isSelected && (
                    <svg
                      className="w-3 h-3 text-white"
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
              </div>
              <span
                className={`ml-3 text-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? "text-indigo-700"
                    : "text-gray-700 group-hover:text-gray-900"
                }`}
              >
                {typeLabels[type] || type}
              </span>
            </label>
          );
        })}
      </div>

      {types.length > 6 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 w-full text-sm text-indigo-600 hover:text-indigo-800 font-medium py-2 px-3 rounded-md hover:bg-indigo-50 transition-colors duration-200"
        >
          {showAll ? "Show Less" : `Show All ${types.length} Types`}
        </button>
      )}

      {selectedTypes.length > 0 && (
        <button
          onClick={clearAllTypes}
          className="mt-4 w-full text-sm text-gray-600 hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50 transition-colors duration-200"
        >
          Clear all selections
        </button>
      )}
    </div>
  );
}
