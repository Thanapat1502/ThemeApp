"use client";

import { useState } from "react";
import { Button, Card, CardBody } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { minimalistThemeColors } from "../../configs/themes/theme1";

// Mock data for the business
const businessData = {
  name: "Zen Coffee House",
  rating: 5,
  description:
    "A minimalist coffee experience focused on quality beans and serene atmosphere. We believe in simplicity, sustainability, and exceptional coffee.",
  website: "https://zencoffeehouse.com",
  address: "123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5394141533!2d100.55999831482!3d13.746681990356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29eccc7e1c9c3%3A0x3b5c1b1b1b1b1b1b!2sBangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1234567890123",
};

const menuItems = [
  {
    id: 1,
    title: "Signature Espresso",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
    url: "https://example.com/espresso",
  },
  {
    id: 2,
    title: "Cold Brew",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
    url: "https://example.com/coldbrew",
  },
  {
    id: 3,
    title: "Matcha Latte",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop",
    url: "https://example.com/matcha",
  },
  {
    id: 4,
    title: "Artisan Pastries",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    url: "https://example.com/pastries",
  },
  {
    id: 5,
    title: "Pour Over",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop",
    url: "https://example.com/pourover",
  },
  {
    id: 6,
    title: "Specialty Beans",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop",
    url: "https://example.com/beans",
  },
];

// Star Rating Component
const StarRating = ({
  rating,
  accent = "teal-500",
}: {
  rating: number;
  accent?: string;
}) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-lg ${
            i < rating ? `text-${accent}` : "text-gray-300"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-2 text-sm text-gray-600">({rating}.0)</span>
    </div>
  );
};

export default function Theme1() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white";
      case 1:
        return "bg-slate-50";
      case 2:
        return "bg-emerald-50";
      case 3:
        return "bg-orange-50";
      default:
        return "bg-white";
    }
  };

  const getTextPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-black";
      case 1:
        return "text-slate-900";
      case 2:
        return "text-gray-900";
      case 3:
        return "text-amber-900";
      default:
        return "text-black";
    }
  };

  const getTextSecondaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-gray-600";
      case 1:
        return "text-slate-600";
      case 2:
        return "text-gray-700";
      case 3:
        return "text-amber-700";
      default:
        return "text-gray-600";
    }
  };

  const getBorderClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "border-gray-100";
      case 1:
        return "border-slate-200";
      case 2:
        return "border-emerald-100";
      case 3:
        return "border-orange-100";
      default:
        return "border-gray-100";
    }
  };

  const getButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-teal-500 hover:bg-teal-600";
      case 1:
        return "bg-blue-500 hover:bg-blue-600";
      case 2:
        return "bg-emerald-500 hover:bg-emerald-600";
      case 3:
        return "bg-orange-500 hover:bg-orange-600";
      default:
        return "bg-teal-500 hover:bg-teal-600";
    }
  };

  const getAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "teal-500";
      case 1:
        return "blue-500";
      case 2:
        return "emerald-500";
      case 3:
        return "orange-500";
      default:
        return "teal-500";
    }
  };

  const getMenuButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "border-teal-500 text-teal-500 hover:bg-teal-500";
      case 1:
        return "border-blue-500 text-blue-500 hover:bg-blue-500";
      case 2:
        return "border-emerald-500 text-emerald-500 hover:bg-emerald-500";
      case 3:
        return "border-orange-500 text-orange-500 hover:bg-orange-500";
      default:
        return "border-teal-500 text-teal-500 hover:bg-teal-500";
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-black transition-colors">
            <span className="mr-2">←</span>
            Back to Themes
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Business Info Card */}
        <section>
          <Card className={`border ${getBorderClass()} shadow-sm`}>
            <CardBody className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Business Image */}
                <div className="order-1 lg:order-1">
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=600&fit=crop"
                      alt="Zen Coffee House Interior"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <div className="order-2 lg:order-2 text-center lg:text-left space-y-6">
                  <h1
                    className={`text-4xl md:text-5xl font-light ${getTextPrimaryClass()} tracking-wide`}>
                    {businessData.name}
                  </h1>

                  <div className="flex justify-center lg:justify-start">
                    <StarRating
                      rating={businessData.rating}
                      accent={getAccentClass()}
                    />
                  </div>

                  <p className={`${getTextSecondaryClass()} leading-relaxed`}>
                    {businessData.description}
                  </p>

                  <div className="pt-4">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getButtonClass()} text-white px-8 py-3 text-lg font-light`}
                      radius="none">
                      Visit Website
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Map Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className={`text-3xl font-light ${getTextPrimaryClass()} mb-2`}>
              Location
            </h2>
            <p className={getTextSecondaryClass()}>{businessData.address}</p>
          </div>

          <Card className={`border ${getBorderClass()} shadow-sm`}>
            <CardBody className="p-0">
              <div className="w-full h-80 overflow-hidden">
                <iframe
                  src={businessData.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Business Location"></iframe>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Menu Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-light ${getTextPrimaryClass()} mb-2`}>
              Our Menu
            </h2>
            <p className={getTextSecondaryClass()}>
              Carefully curated selections
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {menuItems.map((item) => (
              <Card
                key={item.id}
                className={`border ${getBorderClass()} shadow-sm hover:shadow-md transition-shadow duration-300 group`}>
                <CardBody className="p-0">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3
                      className={`text-xl font-light ${getTextPrimaryClass()} mb-4`}>
                      {item.title}
                    </h3>
                    <Button
                      as="a"
                      href={item.url}
                      target="_blank"
                      variant="bordered"
                      className={`${getMenuButtonClass()} hover:text-white`}
                      radius="none">
                      Learn More
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className={`text-center py-8 border-t ${getBorderClass()}`}>
          <p className={`${getTextSecondaryClass()} text-sm`}>
            Theme 1: Minimalist Design
          </p>
        </footer>
      </div>

      {/* Color Picker */}
      <ColorPicker
        colors={minimalistThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
