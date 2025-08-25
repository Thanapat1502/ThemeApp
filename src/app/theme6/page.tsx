"use client";

import { useState } from "react";
import { Button, Card, CardBody } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { formalThemeColors } from "../../configs/themes/theme6";

// Mock data for the formal business
const businessData = {
  name: "Sterling & Associates",
  rating: 5,
  description:
    "Distinguished legal and consulting services with over three decades of excellence. We provide comprehensive solutions for corporate law, mergers & acquisitions, and strategic business consulting.",
  website: "https://sterlingassociates.com",
  address: "321 ถนนราชดำเนิน แขวงพระบรมมหาราชวัง เขตพระนคร กรุงเทพมหานคร",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.3394141533!2d100.49399831482!3d13.766681990356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e298c1b1b1b1b1%3A0x5d5d5d5d5d5d5d5d!2sRatchadamnoen%20Road%2C%20Bangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1234567890123",
};

const serviceItems = [
  {
    id: 1,
    title: "Corporate Law",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    url: "https://example.com/corporate-law",
  },
  {
    id: 2,
    title: "Mergers & Acquisitions",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    url: "https://example.com/mergers",
  },
  {
    id: 3,
    title: "Strategic Consulting",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
    url: "https://example.com/consulting",
  },
  {
    id: 4,
    title: "Compliance & Risk",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
    url: "https://example.com/compliance",
  },
  {
    id: 5,
    title: "Intellectual Property",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
    url: "https://example.com/ip",
  },
  {
    id: 6,
    title: "Executive Advisory",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=300&fit=crop",
    url: "https://example.com/advisory",
  },
];

// Star Rating Component
const StarRating = ({
  rating,
  accent = "gold",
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
            i < rating ? `text-${accent}-500` : "text-gray-300"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-3 text-lg text-gray-600 font-medium">
        ({rating}.0)
      </span>
    </div>
  );
};

export default function Theme6() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gray-50";
      case 1:
        return "bg-slate-50";
      case 2:
        return "bg-stone-50";
      case 3:
        return "bg-red-50";
      default:
        return "bg-gray-50";
    }
  };

  const getPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-black";
      case 1:
        return "bg-blue-900";
      case 2:
        return "bg-gray-900";
      case 3:
        return "bg-red-900";
      default:
        return "bg-black";
    }
  };

  const getSecondaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gray-800";
      case 1:
        return "bg-slate-700";
      case 2:
        return "bg-stone-700";
      case 3:
        return "bg-red-800";
      default:
        return "bg-gray-800";
    }
  };

  const getTextPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-black";
      case 1:
        return "text-blue-900";
      case 2:
        return "text-gray-900";
      case 3:
        return "text-red-900";
      default:
        return "text-black";
    }
  };

  const getTextSecondaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-gray-700";
      case 1:
        return "text-slate-700";
      case 2:
        return "text-stone-700";
      case 3:
        return "text-red-700";
      default:
        return "text-gray-700";
    }
  };

  const getTextMutedClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-gray-500";
      case 1:
        return "text-slate-500";
      case 2:
        return "text-stone-500";
      case 3:
        return "text-red-400";
      default:
        return "text-gray-500";
    }
  };

  const getPrimaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-black hover:bg-gray-800";
      case 1:
        return "bg-blue-900 hover:bg-blue-800";
      case 2:
        return "bg-gray-900 hover:bg-gray-800";
      case 3:
        return "bg-red-900 hover:bg-red-800";
      default:
        return "bg-black hover:bg-gray-800";
    }
  };

  const getSecondaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white hover:bg-gray-50 text-black border-black";
      case 1:
        return "bg-white hover:bg-slate-50 text-blue-900 border-blue-900";
      case 2:
        return "bg-white hover:bg-stone-50 text-gray-900 border-gray-900";
      case 3:
        return "bg-white hover:bg-red-50 text-red-900 border-red-900";
      default:
        return "bg-white hover:bg-gray-50 text-black border-black";
    }
  };

  const getCardClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-white border-gray-200";
      case 1:
        return "bg-white border-slate-200";
      case 2:
        return "bg-white border-stone-200";
      case 3:
        return "bg-white border-red-200";
      default:
        return "bg-white border-gray-200";
    }
  };

  const getAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "yellow-500";
      case 1:
        return "amber-500";
      case 2:
        return "emerald-500";
      case 3:
        return "yellow-400";
      default:
        return "yellow-500";
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Navigation */}
      <nav className={`${getPrimaryClass()} shadow-lg`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-white hover:text-gray-300 transition-colors font-medium">
            <span className="mr-2 text-xl">←</span>
            Back to Themes
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Business Info Card */}
        <section>
          <Card className={`${getCardClass()} border shadow-lg`} radius="none">
            <CardBody className="p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Business Image */}
                <div className="order-1 lg:order-1">
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
                      alt="Sterling & Associates Office"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <div className="order-2 lg:order-2 text-center lg:text-left space-y-8">
                  <h1
                    className={`text-4xl md:text-5xl font-bold ${getTextPrimaryClass()} tracking-tight`}>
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

                  <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getPrimaryButtonClass()} text-white px-8 py-3 text-lg font-semibold shadow-lg`}
                      radius="none"
                      size="lg">
                      Schedule Consultation
                    </Button>
                    <Button
                      variant="bordered"
                      className={`${getSecondaryButtonClass()} px-8 py-3 text-lg font-semibold border-2`}
                      radius="none"
                      size="lg">
                      View Portfolio
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Map Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold ${getTextPrimaryClass()} mb-4`}>
              Our Location
            </h2>
            <p className={`${getTextSecondaryClass()} text-lg`}>
              {businessData.address}
            </p>
          </div>

          <Card className={`${getCardClass()} border shadow-lg`} radius="none">
            <CardBody className="p-8">
              <div
                className={`w-full h-96 ${getBackgroundClass()} flex items-center justify-center border ${
                  getCardClass().split(" ")[1]
                }`}>
                <div className={`text-center ${getTextSecondaryClass()}`}>
                  <div className={`text-5xl mb-4 ${getTextPrimaryClass()}`}>
                    🏢
                  </div>
                  <p
                    className={`text-xl font-semibold ${getTextPrimaryClass()} mb-2`}>
                    Executive Office Location
                  </p>
                  <p className="text-lg">{businessData.address}</p>
                  <p className={`text-sm mt-3 ${getTextMutedClass()}`}>
                    Premium downtown location with executive parking
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Services Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold ${getTextPrimaryClass()} mb-4`}>
              Professional Services
            </h2>
            <p className={`${getTextSecondaryClass()} text-lg`}>
              Comprehensive legal and consulting solutions for distinguished
              clients
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-6">
            {serviceItems.map((item) => (
              <Card
                key={item.id}
                className={`${getCardClass()} border shadow-lg hover:shadow-xl transition-all duration-300 group`}
                radius="none">
                <CardBody className="p-0">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3
                      className={`text-xl font-bold ${getTextPrimaryClass()} mb-4`}>
                      {item.title}
                    </h3>
                    <Button
                      as="a"
                      href={item.url}
                      target="_blank"
                      variant="bordered"
                      className={`${getSecondaryButtonClass()} font-semibold w-full border-2`}
                      radius="none">
                      Learn More
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <Card
            className={`${getPrimaryClass()} shadow-lg border-0`}
            radius="none">
            <CardBody className="p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Discuss Your Legal Needs?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Contact our distinguished team today to schedule a confidential
                consultation and discover how we can serve your business
                interests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-white text-black hover:bg-gray-100 font-semibold px-8 py-3"
                  radius="none"
                  size="lg">
                  Schedule Consultation
                </Button>
                <Button
                  variant="bordered"
                  className="border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 border-2"
                  radius="none"
                  size="lg">
                  Download Brochure
                </Button>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Footer */}
        <footer
          className={`text-center py-8 border-t ${
            getCardClass().split(" ")[1]
          }`}>
          <p className={getTextMutedClass()}>
            Theme 6: Formal & Distinguished Design
          </p>
        </footer>
      </div>

      {/* Color Picker */}
      <ColorPicker
        colors={formalThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
