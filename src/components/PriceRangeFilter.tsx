"use client";

import { useState, useEffect } from "react";
import { presetRanges } from "@/constants";
import { formatCurrency } from "@/helpers";

interface CostRangeSelectorProps {
  minCost: number | undefined;
  maxCost: number | undefined;
  onMinCostChange: (cost: number | undefined) => void;
  onMaxCostChange: (cost: number | undefined) => void;
  maxCostLimit: number;
}

export default function CostRangeSelector({
  minCost,
  maxCost,
  onMinCostChange,
  onMaxCostChange,
  maxCostLimit,
}: CostRangeSelectorProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  useEffect(() => {
    // Check if current range matches any preset
    const matchingPreset = presetRanges.findIndex(
      (preset) => minCost === preset.min && maxCost === preset.max
    );
    setSelectedPreset(matchingPreset >= 0 ? matchingPreset : null);
  }, [minCost, maxCost]);

  const handlePresetSelect = (
    preset: (typeof presetRanges)[0],
    index: number
  ) => {
    onMinCostChange(preset.min);
    onMaxCostChange(preset.max);
    setSelectedPreset(index);
  };

  const clearRange = () => {
    onMinCostChange(undefined);
    onMaxCostChange(undefined);
    setSelectedPreset(null);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Range</h3>

      {/* Preset Ranges */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-700 mb-3">
          Quick Select
        </div>
        <div className="grid grid-cols-1 gap-2">
          {presetRanges.map((preset, index) => (
            <button
              key={index}
              onClick={() => handlePresetSelect(preset, index)}
              className={`text-left px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                selectedPreset === index
                  ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Range */}
      <div className="space-y-4">
        <div className="text-sm font-medium text-gray-700">Custom Range</div>

        <div className="flex items-center space-x-3">
          <label
            htmlFor="min-cost"
            className="text-sm font-medium text-gray-700 min-w-[50px]"
          >
            Min:
          </label>
          <div className="relative flex-1">
            <input
              id="min-cost"
              type="number"
              min="0"
              max={maxCostLimit}
              value={minCost || ""}
              onChange={(e) => {
                const value = e.target.value
                  ? Number(e.target.value)
                  : undefined;
                onMinCostChange(value);
                setSelectedPreset(null);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 hover:border-gray-400"
              placeholder="0"
            />
          </div>
          <span className="text-sm text-gray-500 font-medium">USD</span>
        </div>

        <div className="flex items-center space-x-3">
          <label
            htmlFor="max-cost"
            className="text-sm font-medium text-gray-700 min-w-[50px]"
          >
            Max:
          </label>
          <div className="relative flex-1">
            <input
              id="max-cost"
              type="number"
              min="0"
              max={maxCostLimit}
              value={maxCost || ""}
              onChange={(e) => {
                const value = e.target.value
                  ? Number(e.target.value)
                  : undefined;
                onMaxCostChange(value);
                setSelectedPreset(null);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 hover:border-gray-400"
              placeholder={`${maxCostLimit}`}
            />
          </div>
          <span className="text-sm text-gray-500 font-medium">USD</span>
        </div>

        {/* Range Display */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
          <div className="text-sm text-gray-700">
            <span className="font-medium">Current range:</span>{" "}
            {formatCurrency(minCost || 0)} -{" "}
            {formatCurrency(maxCost || maxCostLimit)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Maximum available: {formatCurrency(maxCostLimit)}
          </div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(100, ((maxCost || maxCostLimit) / maxCostLimit) * 100)}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {(minCost || maxCost) && (
        <button
          onClick={clearRange}
          className="mt-4 w-full text-sm text-gray-600 hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50 transition-colors duration-200"
        >
          Clear range
        </button>
      )}
    </div>
  );
}
