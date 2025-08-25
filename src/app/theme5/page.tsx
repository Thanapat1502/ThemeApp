"use client";

import { useState } from "react";
import { Button, Card, CardBody } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { elegantGlassThemeColors } from "../../configs/themes/theme5";

// Mock data for the elegant business
const businessData = {
  name: "Lumière Boutique",
  rating: 5,
  description:
    "Where elegance meets sophistication. Experience luxury redefined through our curated collection of premium services and exquisite attention to detail.",
  website: "https://lumiereboutique.com",
  address: "567 ถนนเพลินจิต แขวงลุมพินี เขตปทุมวัน กรุงเทพมหานคร",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.4394141533!2d100.54399831482!3d13.756681990356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29ecdc1b1b1b1%3A0x4c4c4c4c4c4c4c4c!2sPloenchit%20Road%2C%20Bangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1234567890123",
};

const serviceItems = [
  {
    id: 1,
    title: "Personal Styling",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    url: "https://example.com/styling",
  },
  {
    id: 2,
    title: "Luxury Spa",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop",
    url: "https://example.com/spa",
  },
  {
    id: 3,
    title: "Fine Jewelry",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
    url: "https://example.com/jewelry",
  },
  {
    id: 4,
    title: "Exclusive Events",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
    url: "https://example.com/events",
  },
  {
    id: 5,
    title: "Art Curation",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    url: "https://example.com/art",
  },
  {
    id: 6,
    title: "Concierge Service",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    url: "https://example.com/concierge",
  },
];

// Star Rating Component
const StarRating = ({
  rating,
  accent = "blue-300",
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
            i < rating ? `text-${accent}` : "text-white/20"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-3 text-lg text-white/80 font-medium">
        ({rating}.0)
      </span>
    </div>
  );
};

export default function Theme5() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundImage = () => {
    switch (selectedColorIndex) {
      case 0:
        return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop";
      case 1:
        return "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop";
      case 2:
        return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop";
      case 3:
        return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop";
      default:
        return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop";
    }
  };

  const getOverlayClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-slate-900/40";
      case 1:
        return "bg-rose-900/40";
      case 2:
        return "bg-emerald-900/40";
      case 3:
        return "bg-purple-900/40";
      default:
        return "bg-slate-900/40";
    }
  };

  const getGlassClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white/10 border-white/20";
      case 1:
        return "bg-white/10 border-rose-200/20";
      case 2:
        return "bg-white/10 border-emerald-200/20";
      case 3:
        return "bg-white/10 border-purple-200/20";
      default:
        return "bg-white/10 border-white/20";
    }
  };

  const getTextPrimaryClass = () => {
    return "text-white";
  };

  const getTextSecondaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-white/80";
      case 1:
        return "text-rose-100/80";
      case 2:
        return "text-emerald-100/80";
      case 3:
        return "text-purple-100/80";
      default:
        return "text-white/80";
    }
  };

  const getTextAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-blue-300";
      case 1:
        return "text-rose-300";
      case 2:
        return "text-emerald-300";
      case 3:
        return "text-purple-300";
      default:
        return "text-blue-300";
    }
  };

  const getPrimaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white/20 hover:bg-white/30 border-white/30";
      case 1:
        return "bg-rose-500/20 hover:bg-rose-500/30 border-rose-300/30";
      case 2:
        return "bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-300/30";
      case 3:
        return "bg-purple-500/20 hover:bg-purple-500/30 border-purple-300/30";
      default:
        return "bg-white/20 hover:bg-white/30 border-white/30";
    }
  };

  const getSecondaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-blue-500/20 hover:bg-blue-500/30 border-blue-300/30 text-blue-300";
      case 1:
        return "bg-white/20 hover:bg-white/30 border-white/30 text-rose-300";
      case 2:
        return "bg-white/20 hover:bg-white/30 border-white/30 text-emerald-300";
      case 3:
        return "bg-white/20 hover:bg-white/30 border-white/30 text-purple-300";
      default:
        return "bg-blue-500/20 hover:bg-blue-500/30 border-blue-300/30 text-blue-300";
    }
  };

  const getAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "blue-300";
      case 1:
        return "rose-300";
      case 2:
        return "emerald-300";
      case 3:
        return "purple-300";
      default:
        return "blue-300";
    }
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${getBackgroundImage()})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}>
      {/* Background Overlay */}
      <div className={`absolute inset-0 ${getOverlayClass()}`}></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav
          className={`${getGlassClass()} backdrop-blur-xl sticky top-0 z-50 border-b`}>
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Link
              href="/"
              className={`inline-flex items-center ${getTextPrimaryClass()} hover:${getTextAccentClass()} transition-colors font-medium`}>
              <span className="mr-2 text-xl">←</span>
              Back to Themes
            </Link>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
          {/* Business Info Card */}
          <section>
            <Card
              className={`${getGlassClass()} backdrop-blur-xl border shadow-2xl`}
              radius="lg">
              <CardBody className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Business Image */}
                  <div className="order-1 lg:order-1">
                    <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden shadow-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop"
                        alt="Lumière Boutique Interior"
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

                    <p
                      className={`${getTextSecondaryClass()} text-lg leading-relaxed`}>
                      {businessData.description}
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                      <Button
                        as="a"
                        href={businessData.website}
                        target="_blank"
                        className={`${getPrimaryButtonClass()} text-white px-8 py-3 text-lg font-medium backdrop-blur-sm border transition-all duration-300`}
                        radius="full"
                        size="lg">
                        ✨ Experience Luxury
                      </Button>
                      <Button
                        className={`${getSecondaryButtonClass()} px-8 py-3 text-lg font-medium backdrop-blur-sm border transition-all duration-300`}
                        radius="full"
                        size="lg">
                        📞 Contact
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
              <h2
                className={`text-3xl font-light ${getTextPrimaryClass()} mb-3`}>
                Our Location
              </h2>
              <p className={`${getTextSecondaryClass()} text-lg`}>
                {businessData.address}
              </p>
            </div>

            <Card
              className={`${getGlassClass()} backdrop-blur-xl border shadow-2xl`}
              radius="lg">
              <CardBody className="p-8">
                <div
                  className={`w-full h-80 ${getGlassClass()} backdrop-blur-sm rounded-2xl flex items-center justify-center border`}>
                  <div className={`text-center ${getTextSecondaryClass()}`}>
                    <div className={`text-5xl mb-4 ${getTextAccentClass()}`}>
                      📍
                    </div>
                    <p
                      className={`text-xl font-medium ${getTextPrimaryClass()} mb-2`}>
                      Elegant Location
                    </p>
                    <p className="text-lg">{businessData.address}</p>
                    <p className="text-sm mt-3 opacity-80">
                      Where luxury meets convenience
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </section>

          {/* Services Grid */}
          <section>
            <div className="text-center mb-12">
              <h2
                className={`text-3xl font-light ${getTextPrimaryClass()} mb-4`}>
                Exquisite Services
              </h2>
              <p className={`${getTextSecondaryClass()} text-lg`}>
                Curated experiences for the discerning clientele
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {serviceItems.map((item) => (
                <Card
                  key={item.id}
                  className={`${getGlassClass()} backdrop-blur-xl border shadow-2xl hover:shadow-3xl transition-all duration-300 group`}
                  radius="lg">
                  <CardBody className="p-0">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 md:p-6 text-center">
                      <h3
                        className={`text-lg md:text-xl font-light ${getTextPrimaryClass()} mb-3 md:mb-4`}>
                        {item.title}
                      </h3>
                      <Button
                        as="a"
                        href={item.url}
                        target="_blank"
                        className={`${getSecondaryButtonClass()} backdrop-blur-sm border font-medium transition-all duration-300 text-sm md:text-base`}
                        radius="full"
                        size="sm">
                        <span className="hidden md:inline">✨ Discover</span>
                        <span className="md:hidden">✨ View</span>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section>
            <Card
              className={`${getGlassClass()} backdrop-blur-xl border shadow-2xl`}
              radius="lg">
              <CardBody className="p-12 text-center">
                <h2
                  className={`text-4xl font-light ${getTextPrimaryClass()} mb-6`}>
                  Experience True Elegance
                </h2>
                <p
                  className={`${getTextSecondaryClass()} text-xl mb-8 max-w-2xl mx-auto`}>
                  Step into a world where every detail is crafted to perfection.
                  Your journey to luxury begins here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    className={`${getPrimaryButtonClass()} text-white font-medium px-10 py-4 text-xl backdrop-blur-sm border transition-all duration-300`}
                    radius="full"
                    size="lg">
                    💎 Book Consultation
                  </Button>
                  <Button
                    className={`${getSecondaryButtonClass()} font-medium px-10 py-4 text-xl backdrop-blur-sm border transition-all duration-300`}
                    radius="full"
                    size="lg">
                    📋 View Portfolio
                  </Button>
                </div>
              </CardBody>
            </Card>
          </section>

          {/* Footer */}
          <footer className="text-center py-8">
            <div
              className={`${getGlassClass()} backdrop-blur-xl rounded-2xl p-6 border`}>
              <p className={`${getTextSecondaryClass()} text-lg font-light`}>
                ✨ Theme 5: Elegant Glass Design ✨
              </p>
            </div>
          </footer>
        </div>

        {/* Color Picker */}
        <ColorPicker
          colors={elegantGlassThemeColors}
          selectedIndex={selectedColorIndex}
          onColorChange={setSelectedColorIndex}
          position="bottom-right"
        />
      </div>
    </div>
  );
}
