"use client";

import { useState } from "react";
import { Card, CardBody } from "@heroui/react";

interface ColorOption {
  name: string;
  [key: string]: unknown;
}

interface ColorPickerProps {
  colors: ColorOption[] | any[];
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

  const getColorPreview = (colorConfig: any) => {
    // Generate a preview based on the color configuration
    if (colorConfig.primaryGradient) {
      // Colorful theme
      return `bg-gradient-to-r ${colorConfig.primaryGradient as string}`;
    } else if (colorConfig.accent) {
      // Minimalist, Professional, or Formal theme
      const accent = colorConfig.accent as string;
      if (accent.includes("-")) {
        // Theme 6 format: "yellow-500"
        return `bg-${accent}`;
      } else {
        // Other themes format: "teal"
        return `bg-${accent}`;
      }
    } else if (colorConfig.primary) {
      // Fallback to primary color
      const primary = colorConfig.primary as string;
      if (primary.startsWith("bg-")) {
        // Theme 6 format: "bg-black"
        return primary;
      } else {
        // Other format
        return `bg-${primary}`;
      }
    }
    return "bg-gray-500";
  };

  const getButtonPreview = (colorConfig: any) => {
    // Simplified preview for the floating button - use solid colors for better visibility
    if (colorConfig.accent) {
      // Use accent color for better visibility
      const accent = colorConfig.accent as string;
      if (accent.includes("-")) {
        // Theme 6 format: "yellow-500"
        return `bg-${accent}`;
      } else {
        // Other themes format: "teal"
        return `bg-${accent}`;
      }
    } else if (colorConfig.primaryGradient) {
      // For gradients, extract a solid color or use a representative color
      const gradient = colorConfig.primaryGradient as string;
      if (gradient.includes("pink")) return "bg-pink-500";
      if (gradient.includes("blue")) return "bg-blue-500";
      if (gradient.includes("green")) return "bg-green-500";
      if (gradient.includes("orange")) return "bg-orange-500";
      return "bg-purple-500"; // Default for gradients
    } else if (colorConfig.primary) {
      const primary = colorConfig.primary as string;
      if (primary.startsWith("bg-")) {
        // Theme 6 format: "bg-black"
        return primary;
      } else {
        // Other format
        return `bg-${primary}`;
      }
    }
    return "bg-gray-500";
  };

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      {/* Color Panel */}
      {isOpen && (
        <Card
          className={`absolute ${panelPositions[position]} mb-2 shadow-2xl border-0 w-64`}
          radius="lg">
          <CardBody className="p-5">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 text-center">
                Choose Color Scheme
              </h3>
              <div className="space-y-2">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      onColorChange(index);
                      setIsOpen(false);
                    }}
                    className={`
                      relative w-full p-3 rounded-lg border-2 transition-all duration-200
                      flex items-center gap-3 hover:shadow-md
                      ${
                        selectedIndex === index
                          ? "border-blue-500 bg-blue-50 shadow-md"
                          : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                      }
                    `}>
                    {/* Color Preview */}
                    <div
                      className={`
                        w-10 h-10 rounded-lg flex-shrink-0 border border-gray-200
                        ${getColorPreview(color)}
                      `}
                    />

                    {/* Color Name */}
                    <div className="flex-1 text-left">
                      <p
                        className={`text-sm font-medium ${
                          selectedIndex === index
                            ? "text-blue-700"
                            : "text-gray-700"
                        }`}>
                        {color.name}
                      </p>
                    </div>

                    {/* Selected Indicator */}
                    {selectedIndex === index && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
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
