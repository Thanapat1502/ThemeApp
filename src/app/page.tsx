"use client";

import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4">
            Theme Demo
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Explore three different design themes for small community
            businesses. Each theme showcases a unique style and approach to
            presenting business information.
          </p>
        </div>

        {/* Theme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Theme 1 - Minimalist */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-teal-500 rounded-full mx-auto mb-2"></div>
                    <div className="text-xs text-slate-600">Clean & Simple</div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 1: Minimalist
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Clean white and black design with teal accents. Perfect for
                  modern, sophisticated businesses.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme1" className="w-full">
                <Button
                  className="w-full bg-slate-800 text-white hover:bg-slate-700"
                  size="lg">
                  View Minimalist Theme
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Theme 2 - Colorful */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
                      <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-white font-medium">
                      Vibrant & Fun
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 2: Colorful
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Bright gradients and playful colors. Ideal for creative
                  businesses and cafes.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme2" className="w-full">
                <Button
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700"
                  size="lg">
                  View Colorful Theme
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Theme 3 - Professional */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-slate-300 rounded-sm mx-auto mb-2"></div>
                    <div className="text-xs text-slate-300">
                      Corporate & Trust
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 3: Professional
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Navy and gray corporate design. Perfect for professional
                  services and consulting.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme3" className="w-full">
                <Button
                  className="w-full bg-slate-700 text-white hover:bg-slate-600"
                  size="lg">
                  View Professional Theme
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Theme 4 - Tropical */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-cyan-400 via-blue-500 to-teal-600 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-cyan-600 text-lg">🏝️</span>
                    </div>
                    <div className="text-xs text-white font-medium">
                      Tropical & Fun
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 4: Tropical
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Vibrant tropical design perfect for tours, activities, and
                  beach businesses.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme4" className="w-full">
                <Button
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white hover:from-cyan-600 hover:to-teal-700"
                  size="lg">
                  View Tropical Theme
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Theme 5 - Elegant Glass */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                  <div className="text-center relative z-10">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-lg">✨</span>
                    </div>
                    <div className="text-xs text-white font-medium">
                      Glass & Elegant
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 5: Elegant Glass
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Sophisticated glass design with blur effects and luxury
                  aesthetics.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme5" className="w-full">
                <Button
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-800 text-white hover:from-slate-600 hover:to-slate-700"
                  size="lg">
                  View Elegant Theme
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Theme 6 - Formal */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-2">
              <div className="w-full">
                <div className="h-32 bg-gradient-to-br from-black via-gray-800 to-gray-900 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-white rounded-sm mx-auto mb-2 flex items-center justify-center">
                      <span className="text-black text-lg font-bold">⚖️</span>
                    </div>
                    <div className="text-xs text-white font-medium">
                      Formal & Distinguished
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800">
                  Theme 6: Formal
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Distinguished formal design perfect for legal firms,
                  consulting, and executive services.
                </p>
              </div>
            </CardHeader>
            <CardBody className="pt-2">
              <Link href="/theme6" className="w-full">
                <Button
                  className="w-full bg-black text-white hover:bg-gray-800"
                  size="lg">
                  View Formal Theme
                </Button>
              </Link>
            </CardBody>
          </Card>
        </div>

        {/* Features Section */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-slate-800">
              What Each Theme Includes
            </h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 text-xl">🏢</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">
                  Business Info Card
                </h3>
                <p className="text-sm text-slate-600">
                  Complete business details with ratings and contact information
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl">🗺️</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">
                  Interactive Map
                </h3>
                <p className="text-sm text-slate-600">
                  Location display with embedded map integration
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-purple-600 text-xl">📱</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">Menu Grid</h3>
                <p className="text-sm text-slate-600">
                  Responsive grid layout showcasing products or services
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Footer */}
        <div className="text-center text-slate-500 text-sm">
          <p>Built with Next.js, TypeScript, Tailwind CSS, and Hero UI</p>
        </div>
      </div>
    </div>
  );
}
