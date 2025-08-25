"use client";

import { useState } from "react";
import { Button, Card, CardBody } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { tropicalThemeColors } from "../../configs/themes/theme4";

// Mock data for the tropical tour business
const businessData = {
  name: "Paradise Adventures",
  rating: 5,
  description:
    "Discover the magic of tropical paradise with our unforgettable tours and activities. From pristine beaches to lush rainforests, we'll take you on adventures that create memories for a lifetime.",
  website: "https://paradiseadventures.com",
  address: "456 หาดป่าตอง ตำบลป่าตอง อำเภอกะทู้ จังหวัดภูเก็ต",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.8394141533!2d98.29399831482!3d7.896681990356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x305025c1b1b1b1b1%3A0x3b3b3b3b3b3b3b3b!2sPatong%20Beach%2C%20Phuket%2C%20Thailand!5e0!3m2!1sen!2sus!4v1234567890123",
};

const activityItems = [
  {
    id: 1,
    title: "Snorkeling Adventure",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
    url: "https://example.com/snorkeling",
  },
  {
    id: 2,
    title: "Sunset Sailing",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    url: "https://example.com/sailing",
  },
  {
    id: 3,
    title: "Jungle Hiking",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
    url: "https://example.com/hiking",
  },
  {
    id: 4,
    title: "Beach Volleyball",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=300&fit=crop",
    url: "https://example.com/volleyball",
  },
  {
    id: 5,
    title: "Kayak Tours",
    image:
      "https://images.unsplash.com/photo-1502780402662-acc01917e4e6?w=400&h=300&fit=crop",
    url: "https://example.com/kayak",
  },
  {
    id: 6,
    title: "Scuba Diving",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    url: "https://example.com/diving",
  },
];

// Star Rating Component
const StarRating = ({
  rating,
  accent = "cyan-500",
}: {
  rating: number;
  accent?: string;
}) => {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-2xl ${
            i < rating ? `text-${accent}` : "text-white/30"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-3 text-lg text-white font-bold drop-shadow">
        ({rating}.0)
      </span>
    </div>
  );
};

export default function Theme4() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-br from-cyan-100 via-blue-50 to-teal-50";
      case 1:
        return "bg-gradient-to-br from-orange-100 via-pink-50 to-red-50";
      case 2:
        return "bg-gradient-to-br from-green-100 via-emerald-50 to-teal-50";
      case 3:
        return "bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-50";
      default:
        return "bg-gradient-to-br from-cyan-100 via-blue-50 to-teal-50";
    }
  };

  const getPrimaryGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-600";
      case 1:
        return "bg-gradient-to-r from-orange-400 via-pink-500 to-red-500";
      case 2:
        return "bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600";
      case 3:
        return "bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-500";
      default:
        return "bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-600";
    }
  };

  const getSecondaryGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-blue-400 via-cyan-500 to-emerald-500";
      case 1:
        return "bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500";
      case 2:
        return "bg-gradient-to-r from-lime-400 via-green-500 to-emerald-500";
      case 3:
        return "bg-gradient-to-r from-indigo-400 via-purple-500 to-blue-500";
      default:
        return "bg-gradient-to-r from-blue-400 via-cyan-500 to-emerald-500";
    }
  };

  const getAccentGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-emerald-400 to-cyan-500";
      case 1:
        return "bg-gradient-to-r from-pink-400 to-orange-500";
      case 2:
        return "bg-gradient-to-r from-emerald-400 to-green-500";
      case 3:
        return "bg-gradient-to-r from-blue-400 to-purple-500";
      default:
        return "bg-gradient-to-r from-emerald-400 to-cyan-500";
    }
  };

  const getPrimaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-cyan-500 hover:bg-cyan-600";
      case 1:
        return "bg-orange-500 hover:bg-orange-600";
      case 2:
        return "bg-emerald-500 hover:bg-emerald-600";
      case 3:
        return "bg-purple-500 hover:bg-purple-600";
      default:
        return "bg-cyan-500 hover:bg-cyan-600";
    }
  };

  const getSecondaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white hover:bg-cyan-50 text-cyan-600";
      case 1:
        return "bg-white hover:bg-orange-50 text-orange-600";
      case 2:
        return "bg-white hover:bg-emerald-50 text-emerald-600";
      case 3:
        return "bg-white hover:bg-purple-50 text-purple-600";
      default:
        return "bg-white hover:bg-cyan-50 text-cyan-600";
    }
  };

  const getAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "cyan-500";
      case 1:
        return "orange-500";
      case 2:
        return "emerald-500";
      case 3:
        return "purple-500";
      default:
        return "cyan-500";
    }
  };

  const getMenuGradients = () => {
    switch (selectedColorIndex) {
      case 0:
        return [
          "from-cyan-400 to-blue-500",
          "from-blue-400 to-teal-500",
          "from-teal-400 to-emerald-500",
          "from-emerald-400 to-cyan-500",
          "from-blue-500 to-cyan-400",
          "from-cyan-500 to-teal-400",
        ];
      case 1:
        return [
          "from-orange-400 to-pink-500",
          "from-pink-400 to-red-500",
          "from-yellow-400 to-orange-500",
          "from-red-400 to-pink-500",
          "from-orange-500 to-yellow-400",
          "from-pink-500 to-orange-400",
        ];
      case 2:
        return [
          "from-green-400 to-emerald-500",
          "from-emerald-400 to-teal-500",
          "from-lime-400 to-green-500",
          "from-teal-400 to-emerald-500",
          "from-emerald-500 to-green-400",
          "from-green-500 to-lime-400",
        ];
      case 3:
        return [
          "from-purple-400 to-blue-500",
          "from-blue-400 to-cyan-500",
          "from-indigo-400 to-purple-500",
          "from-cyan-400 to-blue-500",
          "from-blue-500 to-purple-400",
          "from-purple-500 to-indigo-400",
        ];
      default:
        return [
          "from-cyan-400 to-blue-500",
          "from-blue-400 to-teal-500",
          "from-teal-400 to-emerald-500",
          "from-emerald-400 to-cyan-500",
          "from-blue-500 to-cyan-400",
          "from-cyan-500 to-teal-400",
        ];
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-white hover:text-yellow-300 transition-colors font-semibold drop-shadow">
            <span className="mr-2 text-xl">←</span>
            Back to Themes
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Business Info Card */}
        <section>
          <Card
            className={`${getPrimaryGradientClass()} border-0 shadow-2xl backdrop-blur-sm`}
            radius="lg">
            <CardBody className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Business Image */}
                <div className="order-1 lg:order-1">
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden rounded-2xl shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop"
                      alt="Paradise Adventures Tours"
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
                    <StarRating
                      rating={businessData.rating}
                      accent={getAccentClass()}
                    />
                  </div>

                  <p className="text-white text-lg leading-relaxed font-medium drop-shadow">
                    {businessData.description}
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getPrimaryButtonClass()} text-white px-8 py-3 text-lg font-bold shadow-lg transform hover:scale-105 transition-all duration-300`}
                      radius="full"
                      size="lg">
                      🏝️ Book Adventure
                    </Button>
                    <Button
                      className={`${getSecondaryButtonClass()} px-8 py-3 text-lg font-bold shadow-lg transform hover:scale-105 transition-all duration-300`}
                      radius="full"
                      size="lg">
                      📞 Contact Us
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
            <h2 className="text-4xl font-bold text-slate-800 mb-4 drop-shadow-lg">
              🗺️ Find Paradise
            </h2>
            <p className="text-slate-600 text-xl font-semibold drop-shadow">
              {businessData.address}
            </p>
          </div>

          <Card
            className={`${getSecondaryGradientClass()} border-0 shadow-2xl`}
            radius="lg">
            <CardBody className="p-6">
              <div className="w-full h-80 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-4 border-white/30">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">🏝️</div>
                  <p className="text-2xl font-bold mb-2 drop-shadow">
                    Paradise Location
                  </p>
                  <p className="text-lg font-semibold drop-shadow">
                    {businessData.address}
                  </p>
                  <p className="text-sm mt-2 opacity-80">
                    Your tropical adventure starts here!
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Activities Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4 drop-shadow-lg">
              🌊 Amazing Activities
            </h2>
            <p className="text-slate-600 text-xl font-semibold drop-shadow">
              Adventure awaits at every turn!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {activityItems.map((item, index) => {
              const gradients = getMenuGradients();

              return (
                <Card
                  key={item.id}
                  className={`bg-gradient-to-br ${
                    gradients[index % gradients.length]
                  } border-0 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group`}
                  radius="none">
                  <CardBody className="p-0">
                    <div className="aspect-square overflow-hidden ">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 md:p-6 text-center">
                      <h3 className="text-lg md:text-2xl font-bold text-white mb-3 md:mb-4 drop-shadow">
                        {item.title}
                      </h3>
                      <Button
                        as="a"
                        href={item.url}
                        target="_blank"
                        className="bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-slate-800 font-bold transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                        radius="full"
                        size="sm">
                        <span className="hidden md:inline">🎯 Book Now!</span>
                        <span className="md:hidden">🎯 Book!</span>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section>
          <Card
            className={`${getAccentGradientClass()} border-0 shadow-2xl`}
            radius="lg">
            <CardBody className="p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
                Ready for Paradise? 🌴
              </h2>
              <p className="text-white text-xl mb-8 max-w-2xl mx-auto drop-shadow">
                Don't just dream about paradise – experience it! Book your
                tropical adventure today and create memories that will last a
                lifetime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className={`${getPrimaryButtonClass()} text-white font-bold px-10 py-4 text-xl shadow-lg transform hover:scale-105 transition-all duration-300`}
                  radius="full"
                  size="lg">
                  🏖️ Start Adventure
                </Button>
                <Button
                  className={`${getSecondaryButtonClass()} font-bold px-10 py-4 text-xl shadow-lg transform hover:scale-105 transition-all duration-300`}
                  radius="full"
                  size="lg">
                  📋 View Packages
                </Button>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <p className="text-slate-700 text-lg font-semibold drop-shadow">
              🌺 Theme 4: Tropical Paradise Design 🌺
            </p>
          </div>
        </footer>
      </div>

      {/* Color Picker */}
      <ColorPicker
        colors={tropicalThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
