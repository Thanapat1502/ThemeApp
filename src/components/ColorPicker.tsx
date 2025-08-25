"use client";

import { useState } from "react";
import { Card, CardBody } from "@heroui/react";

interface ColorOption {
  name: string;
  [key: string]: any;
}

interface ColorPickerProps {
  colors: ColorOption[];
  selectedIndex: number;
  onColorChange: (index: number) => void;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}

export default function ColorPicker({
  colors,
  selectedIndex,
  onColorChange,
  position = "bottom-right",
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const positionClasses = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
  };

  const panelPositions = {
    "bottom-right": "bottom-16 right-0",
    "bottom-left": "bottom-16 left-0",
    "top-right": "top-16 right-0",
    "top-left": "top-16 left-0",
  };

  const getColorPreview = (colorConfig: ColorOption) => {
    // Generate a preview based on the color configuration
    if (colorConfig.primaryGradient) {
      // Colorful theme
      return `bg-gradient-to-r ${colorConfig.primaryGradient}`;
    } else if (colorConfig.accent) {
      // Minimalist or Professional theme
      return `bg-${colorConfig.accent}`;
    } else if (colorConfig.primary) {
      // Fallback to primary color
      return `bg-${colorConfig.primary}`;
    }
    return "bg-gray-500";
  };

  const getButtonPreview = (colorConfig: ColorOption) => {
    // Simplified preview for the floating button - use solid colors for better visibility
    if (colorConfig.accent) {
      // Use accent color for better visibility
      return `bg-${colorConfig.accent}`;
    } else if (colorConfig.primaryGradient) {
      // For gradients, extract a solid color or use a representative color
      if (colorConfig.primaryGradient.includes("pink")) return "bg-pink-500";
      if (colorConfig.primaryGradient.includes("blue")) return "bg-blue-500";
      if (colorConfig.primaryGradient.includes("green")) return "bg-green-500";
      if (colorConfig.primaryGradient.includes("orange"))
        return "bg-orange-500";
      return "bg-purple-500"; // Default for gradients
    } else if (colorConfig.primary) {
      return `bg-${colorConfig.primary}`;
    }
    return "bg-gray-500";
  };

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      {/* Color Panel */}
      {isOpen && (
        <Card
          className={`absolute ${panelPositions[position]} mb-2 shadow-2xl border-0`}
          radius="lg">
          <CardBody className="p-4">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Choose Color Scheme
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      onColorChange(index);
                      setIsOpen(false);
                    }}
                    className={`
                      relative p-3 rounded-lg border-2 transition-all duration-200
                      ${
                        selectedIndex === index
                          ? "border-gray-800 shadow-md"
                          : "border-gray-200 hover:border-gray-400"
                      }
                    `}>
                    {/* Color Preview */}
                    <div
                      className={`
                        w-full h-8 rounded-md mb-2
                        ${getColorPreview(color)}
                      `}
                    />

                    {/* Color Name */}
                    <p className="text-xs font-medium text-gray-600 text-center">
                      {color.name}
                    </p>

                    {/* Selected Indicator */}
                    {selectedIndex === index && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-12 h-12 rounded-full shadow-lg border-2 border-white
          ${getButtonPreview(colors[selectedIndex])}
          hover:scale-110 transition-all duration-200
          flex items-center justify-center
        `}>
        <span className="text-white text-lg">🎨</span>
      </button>
    </div>
  );
}
