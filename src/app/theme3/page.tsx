"use client";

import { useState } from "react";
import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";
import ColorPicker from "../../components/ColorPicker";
import { professionalThemeColors } from "../../configs/themes/theme3";

// Mock data for the business
const businessData = {
  name: "Sterling & Associates",
  rating: 5,
  description:
    "Premier consulting firm specializing in strategic business solutions, financial advisory, and corporate restructuring. We deliver excellence through expertise, integrity, and innovative thinking.",
  website: "https://sterlingassociates.com",
  address: "789 Executive Plaza, Financial District",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.123456789!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123",
};

const serviceItems = [
  {
    id: 1,
    title: "Strategic Consulting",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    url: "https://example.com/strategic-consulting",
  },
  {
    id: 2,
    title: "Financial Advisory",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
    url: "https://example.com/financial-advisory",
  },
  {
    id: 3,
    title: "Risk Management",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    url: "https://example.com/risk-management",
  },
  {
    id: 4,
    title: "Corporate Restructuring",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
    url: "https://example.com/restructuring",
  },
  {
    id: 5,
    title: "Market Analysis",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    url: "https://example.com/market-analysis",
  },
  {
    id: 6,
    title: "Executive Training",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    url: "https://example.com/executive-training",
  },
];

// Star Rating Component
const StarRating = ({
  rating,
  accent = "amber-500",
}: {
  rating: number;
  accent?: string;
}) => {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-xl ${
            i < rating ? `text-${accent}` : "text-gray-300"
          }`}>
          ★
        </span>
      ))}
      <span className="ml-3 text-sm text-gray-600 font-medium">
        ({rating}.0 Rating)
      </span>
    </div>
  );
};

export default function Theme3() {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  // Create complete class names for Tailwind CSS
  const getBackgroundClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-gray-50";
      case 1:
        return "bg-blue-50";
      case 2:
        return "bg-gray-100";
      case 3:
        return "bg-purple-50";
      default:
        return "bg-gray-50";
    }
  };

  const getPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-slate-800";
      case 1:
        return "bg-blue-900";
      case 2:
        return "bg-gray-900";
      case 3:
        return "bg-purple-900";
      default:
        return "bg-slate-800";
    }
  };

  const getTextPrimaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-slate-800";
      case 1:
        return "text-blue-900";
      case 2:
        return "text-gray-900";
      case 3:
        return "text-purple-900";
      default:
        return "text-slate-800";
    }
  };

  const getTextSecondaryClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-gray-600";
      case 1:
        return "text-blue-700";
      case 2:
        return "text-gray-700";
      case 3:
        return "text-purple-700";
      default:
        return "text-gray-600";
    }
  };

  const getTextLightClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "text-gray-300";
      case 1:
        return "text-blue-300";
      case 2:
        return "text-gray-400";
      case 3:
        return "text-purple-300";
      default:
        return "text-gray-300";
    }
  };

  const getAccentClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "amber-500";
      case 1:
        return "yellow-500";
      case 2:
        return "emerald-500";
      case 3:
        return "orange-500";
      default:
        return "amber-500";
    }
  };

  const getPrimaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "bg-slate-800 hover:bg-slate-700";
      case 1:
        return "bg-blue-900 hover:bg-blue-800";
      case 2:
        return "bg-gray-900 hover:bg-gray-800";
      case 3:
        return "bg-purple-900 hover:bg-purple-800";
      default:
        return "bg-slate-800 hover:bg-slate-700";
    }
  };

  const getSecondaryButtonClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "border-slate-600 text-slate-600 hover:bg-slate-600";
      case 1:
        return "border-blue-700 text-blue-700 hover:bg-blue-700";
      case 2:
        return "border-gray-700 text-gray-700 hover:bg-gray-700";
      case 3:
        return "border-purple-700 text-purple-700 hover:bg-purple-700";
      default:
        return "border-slate-600 text-slate-600 hover:bg-slate-600";
    }
  };

  const getBorderClass = () => {
    switch (selectedColorIndex) {
      case 0:
        return "border-gray-200";
      case 1:
        return "border-blue-200";
      case 2:
        return "border-gray-300";
      case 3:
        return "border-purple-200";
      default:
        return "border-gray-200";
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()}`}>
      {/* Navigation */}
      <nav className={`${getPrimaryClass()} shadow-lg`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-gray-300 hover:text-white transition-colors font-medium">
            <span className="mr-2">←</span>
            Back to Themes
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Business Info Card */}
        <section>
          <Card className="bg-white shadow-lg border-0" radius="none">
            <CardBody className="p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Business Image */}
                <div className="order-1 lg:order-1">
                  <div className="aspect-[4/3] lg:aspect-[3/2] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=600&fit=crop"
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

                  <div className="pt-6">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className={`${getPrimaryButtonClass()} text-white px-8 py-3 text-lg font-semibold shadow-lg`}
                      radius="none"
                      size="lg">
                      Schedule Consultation
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Map Section */}
        <section>
          <div className="text-center mb-10">
            <h2 className={`text-3xl font-bold ${getTextPrimaryClass()} mb-3`}>
              Our Location
            </h2>
            <p className={`${getTextSecondaryClass()} text-lg`}>
              {businessData.address}
            </p>
          </div>

          <Card className="bg-white shadow-lg border-0" radius="none">
            <CardBody className="p-8">
              <div
                className={`w-full h-96 ${getBackgroundClass()} flex items-center justify-center border ${getBorderClass()}`}>
                <div className={`text-center ${getTextSecondaryClass()}`}>
                  <div className={`text-5xl mb-4 ${getTextPrimaryClass()}`}>
                    📍
                  </div>
                  <p
                    className={`text-xl font-semibold ${getTextPrimaryClass()} mb-2`}>
                    Professional Office Location
                  </p>
                  <p className="text-lg">{businessData.address}</p>
                  <p className={`text-sm mt-3 ${getTextSecondaryClass()}`}>
                    Convenient downtown location with parking available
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
              Our Services
            </h2>
            <p className={`${getTextSecondaryClass()} text-lg`}>
              Comprehensive business solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {serviceItems.map((item) => (
              <Card
                key={item.id}
                className="bg-white shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 group"
                radius="none">
                <CardBody className="p-0">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-8">
                    <h3
                      className={`text-xl font-bold ${getTextPrimaryClass()} mb-4`}>
                      {item.title}
                    </h3>
                    <Button
                      as="a"
                      href={item.url}
                      target="_blank"
                      variant="bordered"
                      className={`${getSecondaryButtonClass()} hover:text-white font-semibold w-full`}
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
                Ready to Get Started?
              </h2>
              <p
                className={`${getTextLightClass()} text-lg mb-8 max-w-2xl mx-auto`}>
                Contact us today to discuss how we can help your business
                achieve its goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-white text-slate-800 hover:bg-gray-100 font-semibold px-8 py-3"
                  radius="none"
                  size="lg">
                  Contact Us
                </Button>
                <Button
                  variant="bordered"
                  className="border-white text-white hover:bg-white hover:text-slate-800 font-semibold px-8 py-3"
                  radius="none"
                  size="lg">
                  Download Brochure
                </Button>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* Footer */}
        <footer className={`text-center py-8 border-t ${getBorderClass()}`}>
          <p className={getTextSecondaryClass()}>
            Theme 3: Professional & Corporate Design
          </p>
        </footer>
      </div>

      {/* Color Picker */}
      <ColorPicker
        colors={professionalThemeColors}
        selectedIndex={selectedColorIndex}
        onColorChange={setSelectedColorIndex}
        position="bottom-right"
      />
    </div>
  );
}
