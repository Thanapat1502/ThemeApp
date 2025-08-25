"use client";

import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";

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
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-xl ${
            i < rating ? "text-amber-500" : "text-gray-300"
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
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-slate-800 shadow-lg">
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
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">
                    {businessData.name}
                  </h1>

                  <div className="flex justify-center lg:justify-start">
                    <StarRating rating={businessData.rating} />
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed">
                    {businessData.description}
                  </p>

                  <div className="pt-6">
                    <Button
                      as="a"
                      href={businessData.website}
                      target="_blank"
                      className="bg-slate-800 text-white hover:bg-slate-700 px-8 py-3 text-lg font-semibold shadow-lg"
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
            <h2 className="text-3xl font-bold text-slate-800 mb-3">
              Our Location
            </h2>
            <p className="text-gray-600 text-lg">{businessData.address}</p>
          </div>

          <Card className="bg-white shadow-lg border-0" radius="none">
            <CardBody className="p-8">
              <div className="w-full h-96 bg-gray-100 flex items-center justify-center border border-gray-200">
                <div className="text-center text-gray-500">
                  <div className="text-5xl mb-4 text-slate-600">📍</div>
                  <p className="text-xl font-semibold text-slate-700 mb-2">
                    Professional Office Location
                  </p>
                  <p className="text-lg">{businessData.address}</p>
                  <p className="text-sm mt-3 text-gray-500">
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
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Our Services
            </h2>
            <p className="text-gray-600 text-lg">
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
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                      {item.title}
                    </h3>
                    <Button
                      as="a"
                      href={item.url}
                      target="_blank"
                      variant="bordered"
                      className="border-slate-600 text-slate-600 hover:bg-slate-600 hover:text-white font-semibold w-full"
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
          <Card className="bg-slate-800 shadow-lg border-0" radius="none">
            <CardBody className="p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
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
        <footer className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-500">
            Theme 3: Professional & Corporate Design
          </p>
        </footer>
      </div>
    </div>
  );
}
