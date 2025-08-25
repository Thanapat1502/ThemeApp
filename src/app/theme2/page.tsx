"use client";

import { useState } from "react";
import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { thaiLuxuryThemeColors } from "../../configs/themes/theme2";

// ข้อมูลจำลองสำหรับธุรกิจไทยหรูหรา
const businessData = {
  name: "โกลเด้น โลตัส ไทย",
  rating: 5,
  description:
    "ดื่มด่ำกับความหรูหราแบบไทยแท้ ร้านอาหารหรูหราของเราผสมผสานศิลปะการทำอาหารไทยดั้งเดิมกับการต้อนรับแบบราชวงศ์ ตกแต่งด้วยทองคำและรสชาติเลิศรสที่จะพาคุณไปสู่หัวใจของวัฒนธรรมไทย",
  website: "https://goldenlotusthai.com",
  address: "888 ถนนสีลม แขวงสีลม เขตบางรัก กรุงเทพมหานคร",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.6394141533!2d100.53399831482!3d13.726681990356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29f2c1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sSilom%20Road%2C%20Bangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1234567890123",
};

const thaiExperiences = [
  {
    id: 1,
    title: "อาหารไทยราชวงศ์",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop",
    url: "https://example.com/royal-cuisine",
  },
  {
    id: 2,
    title: "ผัดไทยทองคำ",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop",
    url: "https://example.com/pad-thai",
  },
  {
    id: 3,
    title: "สปานวดไทย",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop",
    url: "https://example.com/spa",
  },
  {
    id: 4,
    title: "การแสดงรำไทย",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    url: "https://example.com/dance",
  },
  {
    id: 5,
    title: "พิธีชงชาไทย",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
    url: "https://example.com/tea-ceremony",
  },
  {
    id: 6,
    title: "สวนบัว",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    url: "https://example.com/lotus-garden",
  },
];

// Star Rating Component with Gold Accent
const StarRating = ({
  rating,
  accent = "yellow-400",
}: {
  rating: number;
  accent?: string;
}) => {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-3xl ${
            i < rating ? `text-${accent}` : "text-amber-800/30"
          } drop-shadow-lg`}>
          ★
        </span>
      ))}
      <span className="ml-3 text-lg text-amber-100 font-bold drop-shadow">
        ({rating}.0)
      </span>
    </div>
  );
};

export default function Theme2() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS - Thai Luxury Theme
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-br from-black via-gray-900 to-gray-800";
      case 1:
        return "bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-900";
      case 2:
        return "bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-900";
      default:
        return "bg-gradient-to-br from-black via-gray-900 to-gray-800";
    }
  };

  const getPrimaryGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600";
      case 1:
        return "bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-600";
      case 2:
        return "bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600";
      default:
        return "bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600";
    }
  };

  const getSecondaryGradientClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-gray-900 via-black to-gray-800";
      case 1:
        return "bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600";
      case 2:
        return "bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600";
      default:
        return "bg-gradient-to-r from-gray-900 via-black to-gray-800";
    }
  };

  const getGoldAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-yellow-400 to-amber-500";
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-500";
      case 2:
        return "bg-gradient-to-r from-yellow-400 to-amber-500";
      case 3:
        return "bg-gradient-to-r from-yellow-300 to-yellow-400";
      default:
        return "bg-gradient-to-r from-yellow-400 to-amber-500";
    }
  };

  const getTextPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-yellow-100";
      case 1:
        return "text-emerald-100";
      case 2:
        return "text-purple-100";
      default:
        return "text-yellow-100";
    }
  };

  const getTextGoldClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-yellow-400";
      case 1:
        return "text-yellow-400";
      case 2:
        return "text-yellow-400";
      case 3:
        return "text-yellow-400";
      default:
        return "text-yellow-400";
    }
  };

  const getPrimaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gradient-to-r from-yellow-500 to-amber-600 text-black hover:from-yellow-400 hover:to-amber-500";
      case 1:
        return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-emerald-900 hover:from-yellow-400 hover:to-yellow-500";
      case 2:
        return "bg-gradient-to-r from-yellow-500 to-amber-600 text-purple-900 hover:from-yellow-400 hover:to-amber-500";
      default:
        return "bg-gradient-to-r from-yellow-500 to-amber-600 text-black hover:from-yellow-400 hover:to-amber-500";
    }
  };

  const getSecondaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-transparent text-yellow-400 hover:bg-yellow-400/10 border-yellow-400";
      case 1:
        return "bg-transparent text-yellow-400 hover:bg-yellow-400/10 border-yellow-400";
      case 2:
        return "bg-transparent text-yellow-400 hover:bg-yellow-400/10 border-yellow-400";
      default:
        return "bg-transparent text-yellow-400 hover:bg-yellow-400/10 border-yellow-400";
    }
  };

  const getCardClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-black/80 border-2 border-yellow-400";
      case 1:
        return "bg-emerald-900/80 border-2 border-yellow-400";
      case 2:
        return "bg-purple-900/80 border-2 border-yellow-400";
      default:
        return "bg-black/80 border-2 border-yellow-400";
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
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden rounded-2xl border-2 border-yellow-400">
                    <img
                      src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop"
                      alt="Golden Lotus Thai Restaurant Interior"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <div className="order-2 lg:order-2 text-center lg:text-left space-y-6 p-6 rounded-2xl border-2 border-yellow-400 bg-black/20">
                  <div className="flex items-center gap-4 justify-center lg:justify-start">
                    <div
                      className={`w-2 h-16 ${getGoldAccentClass()} rounded-full`}></div>
                    <h1
                      className={`text-4xl md:text-6xl font-bold ${getTextPrimaryClass()} tracking-wide drop-shadow-lg`}>
                      {businessData.name}
                    </h1>
                    <div
                      className={`w-2 h-16 ${getGoldAccentClass()} rounded-full`}></div>
                  </div>

                  <div className="flex justify-center lg:justify-start">
                    <StarRating
                      rating={businessData.rating}
                      accent={getTextGoldClass().replace("text-", "")}
                    />
                  </div>

                  <p
                    className={`${getTextPrimaryClass()} text-lg leading-relaxed font-medium drop-shadow`}>
                    {businessData.description}
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getPrimaryButtonClass()} px-10 py-4 text-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-300`}
                      radius="lg"
                      size="lg">
                      🌸 ลิ้มรสไทย 🌸
                    </Button>
                    <Button
                      variant="bordered"
                      className={`${getSecondaryButtonClass()} border-2 px-10 py-4 text-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-300`}
                      radius="lg"
                      size="lg">
                      🏮 จองโต๊ะ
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
              เยี่ยมชม โกลเด้น โลตัส ไทย
            </h2>
            <p className="text-white text-xl font-semibold drop-shadow">
              {businessData.address}
            </p>
          </div>

          <Card
            className={`${getSecondaryGradientClass()} border-2 border-yellow-400 shadow-2xl`}>
            <CardBody className="p-0">
              <div className="w-full h-80 overflow-hidden rounded-2xl">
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
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              ประสบการณ์ไทยหรูหรา
            </h2>
            <p className="text-white text-xl font-semibold drop-shadow">
              ค้นพบรสชาติไทยแท้พร้อมความหรูหราสีทอง!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-8">
            {thaiExperiences.map((item) => {
              return (
                <Card
                  key={item.id}
                  className="bg-black/30 backdrop-blur-md shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group">
                  <CardBody className="p-0">
                    <div className="aspect-square overflow-hidden ">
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
        colors={thaiLuxuryThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
