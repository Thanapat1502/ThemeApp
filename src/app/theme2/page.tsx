"use client";

import { useState } from "react";
import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { colorfulThemeColors } from "../../configs/themes/theme2";

// Mock data for the business
const businessData = {
  name: "Rainbow Bites Café",
  rating: 5,
  description:
    "Where flavor meets fun! Our vibrant café serves up colorful dishes, creative smoothie bowls, and Instagram-worthy treats that taste as amazing as they look.",
  website: "https://rainbowbites.com",
  address: "456 Colorful Avenue, Arts District",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.123456789!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123",
};

const menuItems = [
  {
    id: 1,
    title: "Rainbow Smoothie Bowl",
    image:
      "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
    url: "https://example.com/smoothie-bowl",
  },
  {
    id: 2,
    title: "Unicorn Frappé",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
    url: "https://example.com/unicorn-frappe",
  },
  {
    id: 3,
    title: "Colorful Macarons",
    image:
      "https://images.unsplash.com/photo-1558312657-b2dead03d494?w=400&h=300&fit=crop",
    url: "https://example.com/macarons",
  },
  {
    id: 4,
    title: "Galaxy Cake",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    url: "https://example.com/galaxy-cake",
  },
  {
    id: 5,
    title: "Tropical Paradise",
    image:
      "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop",
    url: "https://example.com/tropical",
  },
];

// Star Rating Component
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-2xl ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-2 text-lg text-white font-bold">({rating}.0)</span>
    </div>
  );
};

export default function Theme2() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500";
      case 1:
        return "bg-gradient-to-br from-red-400 via-pink-500 to-purple-500";
      case 2:
        return "bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-500";
      case 3:
        return "bg-gradient-to-br from-emerald-400 via-green-500 to-lime-500";
      default:
        return "bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500";
    }
  };

  const getPrimaryGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600";
      case 1:
        return "bg-gradient-to-r from-orange-400 via-red-500 to-pink-600";
      case 2:
        return "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600";
      case 3:
        return "bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600";
      default:
        return "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600";
    }
  };

  const getAccentGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-green-400 to-blue-500";
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-red-500";
      case 2:
        return "bg-gradient-to-r from-teal-400 to-blue-500";
      case 3:
        return "bg-gradient-to-r from-lime-400 to-green-500";
      default:
        return "bg-gradient-to-r from-green-400 to-blue-500";
    }
  };

  const getButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-700";
      case 1:
        return "bg-white text-red-600 hover:bg-orange-300 hover:text-red-700";
      case 2:
        return "bg-white text-blue-600 hover:bg-cyan-300 hover:text-blue-700";
      case 3:
        return "bg-white text-emerald-600 hover:bg-green-300 hover:text-emerald-700";
      default:
        return "bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-700";
    }
  };

  const getMenuGradients = () => {
    switch (selectedColorIndex) {
      case 0:
        return [
          "from-pink-500 to-rose-500",
          "from-purple-500 to-indigo-500",
          "from-blue-500 to-cyan-500",
          "from-green-500 to-emerald-500",
          "from-yellow-500 to-orange-500",
        ];
      case 1:
        return [
          "from-red-500 to-pink-500",
          "from-orange-500 to-red-500",
          "from-yellow-500 to-orange-500",
          "from-pink-500 to-purple-500",
          "from-purple-500 to-pink-500",
        ];
      case 2:
        return [
          "from-blue-500 to-cyan-500",
          "from-cyan-500 to-teal-500",
          "from-teal-500 to-blue-500",
          "from-indigo-500 to-blue-500",
          "from-blue-500 to-indigo-500",
        ];
      case 3:
        return [
          "from-green-500 to-emerald-500",
          "from-emerald-500 to-teal-500",
          "from-lime-500 to-green-500",
          "from-teal-500 to-cyan-500",
          "from-green-500 to-lime-500",
        ];
      default:
        return [
          "from-pink-500 to-rose-500",
          "from-purple-500 to-indigo-500",
          "from-blue-500 to-cyan-500",
          "from-green-500 to-emerald-500",
          "from-yellow-500 to-orange-500",
        ];
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-white hover:text-yellow-300 transition-colors font-semibold">
            <span className="mr-2 text-xl">←</span>
            Back to Themes
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Business Info Card */}
        <section>
          <Card className={`${getPrimaryGradientClass()} border-0 shadow-2xl`}>
            <CardBody className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Business Image */}
                <div className="order-1 lg:order-1">
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=600&fit=crop"
                      alt="Rainbow Bites Café Interior"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <div className="order-2 lg:order-2 text-center lg:text-left space-y-6">
                  <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wide drop-shadow-lg">
                    {businessData.name}
                  </h1>

                  <div className="flex justify-center lg:justify-start">
                    <StarRating rating={businessData.rating} />
                  </div>

                  <p className="text-white text-lg leading-relaxed font-medium drop-shadow">
                    {businessData.description}
                  </p>

                  <div className="pt-4">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getButtonClass()} px-10 py-4 text-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-300`}
                      radius="full"
                      size="lg">
                      🌈 Visit Our Website 🌈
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
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              📍 Find Us Here!
            </h2>
            <p className="text-white text-xl font-semibold drop-shadow">
              {businessData.address}
            </p>
          </div>

          <Card className={`${getAccentGradientClass()} border-0 shadow-2xl`}>
            <CardBody className="p-6">
              <div className="w-full h-80 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-4 border-white/30">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="text-2xl font-bold mb-2">Interactive Map</p>
                  <p className="text-lg font-semibold">
                    {businessData.address}
                  </p>
                  <p className="text-sm mt-2 opacity-80">
                    Come visit our colorful space!
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Menu Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              🎨 Our Colorful Menu
            </h2>
            <p className="text-white text-xl font-semibold drop-shadow">
              Taste the rainbow of flavors!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-8">
            {menuItems.map((item, index) => {
              const gradients = getMenuGradients();

              return (
                <Card
                  key={item.id}
                  className={`bg-gradient-to-br ${
                    gradients[index % gradients.length]
                  } border-0 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group`}>
                  <CardBody className="p-0">
                    <div className="aspect-square overflow-hidden rounded-t-2xl">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3 md:p-6 text-center">
                      <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4 drop-shadow">
                        {item.title}
                      </h3>
                      <Button
                        as="a"
                        href={item.url}
                        target="_blank"
                        className="bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-purple-600 font-bold transform hover:scale-105 transition-all duration-300 text-xs md:text-base"
                        radius="full"
                        size="sm">
                        <span className="hidden md:inline">
                          ✨ Try It Now! ✨
                        </span>
                        <span className="md:hidden">✨ Try It! ✨</span>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <p className="text-white text-lg font-semibold drop-shadow">
              🌈 Theme 2: Colorful & Fun Design 🌈
            </p>
          </div>
        </footer>
      </div>

      {/* Color Picker */}
      <ColorPicker
        colors={colorfulThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
