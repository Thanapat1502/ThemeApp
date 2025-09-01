"use client";

import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";
import MinimalMaintenancePage from "../components/maintenance/minimal-maintenance";
import { useEffect, useState } from "react";
import { exterminate } from "../lib/timeout";

export default function Home() {
  const [exterminated, setExterminated] = useState(exterminate());

  useEffect(() => {
    if (exterminated) return; // Already exterminated, no need to set timer

    const timer = setInterval(() => {
      if (exterminate()) {
        setExterminated(true);
      }
    }, 60000); // 1 minute

    return () => clearInterval(timer);
  }, [exterminated]);

  if (exterminated) {
    return <MinimalMaintenancePage />;
  } else {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4">
              ตัวอย่างธีม
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท
              แต่ละธีมแสดงให้เห็นถึงสไตล์และแนวทางที่เป็นเอกลักษณ์ในการนำเสนอข้อมูลธุรกิจ
              ตั้งแต่แบบมินิมอลไปจนถึงการออกแบบวัฒนธรรมหรูหรา
            </p>
          </div>

          {/* Theme Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Theme 1 - Minimalist */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="pb-2">
                <div className="w-full">
                  <div className="h-32 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-teal-500 rounded-full mx-auto mb-2"></div>
                      <div className="text-xs text-slate-600">
                        Clean & Simple
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    ธีม 1: Minimal
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบสีขาวและดำที่สะอาดตาพร้อมสีเขียวอมฟ้า
                    เหมาะสำหรับธุรกิจที่ทันสมัยและมีความซับซ้อน
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme1" className="w-full">
                  <Button
                    className="w-full bg-slate-800 text-white hover:bg-slate-700"
                    size="lg">
                    ดูธีม Minimal
                  </Button>
                </Link>
              </CardBody>
            </Card>

            {/* Theme 2 - Thai Luxury */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="pb-2">
                <div className="w-full">
                  <div className="h-32 bg-gradient-to-br from-black via-gray-900 to-gray-800 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-black text-lg">🌸</span>
                      </div>
                      <div className="text-xs text-yellow-400 font-medium">
                        Thai & Luxury
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    ธีม 2: Thai Luxury
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบวัฒนธรรมไทยที่เข้มข้นพร้อมสีทองเป็นจุดเด่น
                    เหมาะสำหรับร้านอาหารหรูและประสบการณ์ทางวัฒนธรรม
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme2" className="w-full">
                  <Button
                    className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black hover:from-yellow-400 hover:to-amber-500"
                    size="lg">
                    ดูธีม Thai Luxury
                  </Button>
                </Link>
              </CardBody>
            </Card>

            {/* Theme 3 - Professional */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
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
                    ธีม 3: Professional
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบองค์กรสีน้ำเงินเข้มและเทา
                    เหมาะสำหรับบริการมืออาชีพและที่ปรึกษา
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme3" className="w-full">
                  <Button
                    className="w-full bg-slate-700 text-white hover:bg-slate-600"
                    size="lg">
                    ดูธีม Professional
                  </Button>
                </Link>
              </CardBody>
            </Card>

            {/* Theme 4 - Tropical */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="pb-2">
                <div className="w-full">
                  <div className="h-32 bg-gradient-to-br from-cyan-400 via-blue-500 to-teal-600 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-cyan-600 text-lg">🏝️</span>
                      </div>
                      <div className="text-xs text-white font-medium">
                        ท่องเที่ยว & กิจกรรม
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    ธีม 4: Colorful
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบเขตร้อนที่มีชีวิตชีวา เหมาะสำหรับทัวร์ กิจกรรม
                    และธุรกิจริมชายหาด
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme4" className="w-full">
                  <Button
                    className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white hover:from-cyan-600 hover:to-teal-700"
                    size="lg">
                    ดูธีม Colorful
                  </Button>
                </Link>
              </CardBody>
            </Card>

            {/* Theme 5 - Elegant Glass */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="pb-2">
                <div className="w-full">
                  <div className="h-32 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                    <div className="text-center relative z-10">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white text-lg">✨</span>
                      </div>
                      <div className="text-xs text-white font-medium">
                        โปร่งใส & หรูหรา
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    ธีม 5: Glassy
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบโปร่งใส่ที่ซับซ้อนพร้อมเอฟเฟกต์เบลอเพื่อความสวยงาม+หรูหรามีระดับ
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme5" className="w-full">
                  <Button
                    className="w-full bg-gradient-to-r from-slate-700 to-slate-800 text-white hover:from-slate-600 hover:to-slate-700"
                    size="lg">
                    ดูธีม Glassy
                  </Button>
                </Link>
              </CardBody>
            </Card>

            {/* Theme 6 - Formal */}
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="pb-2">
                <div className="w-full">
                  <div className="h-32 bg-gradient-to-br from-black via-gray-800 to-gray-900 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-white rounded-sm mx-auto mb-2 flex items-center justify-center">
                        <span className="text-black text-lg font-bold">⚖️</span>
                      </div>
                      <div className="text-xs text-white font-medium">
                        เป็นทางการ
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    ธีม 6: Formal
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    การออกแบบเป็นทางการ ลด gap
                    ระหว่างเมนูเพื่อเอฟเฟคการ์ดเชื่อมต่อกัน
                  </p>
                </div>
              </CardHeader>
              <CardBody className="pt-2">
                <Link href="/theme6" className="w-full">
                  <Button
                    className="w-full bg-black text-white hover:bg-gray-800"
                    size="lg">
                    ดูธีม Formal
                  </Button>
                </Link>
              </CardBody>
            </Card>
          </div>

          {/* Features Section */}
          <Card className="mb-8 bg-white">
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
                    Complete business details with ratings and contact
                    information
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
                  <h3 className="font-semibold text-slate-800 mb-2">
                    Menu Grid
                  </h3>
                  <p className="text-sm text-slate-600">
                    Responsive grid layout showcasing products or services
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Footer */}
          <div className="text-center text-slate-500 text-sm">
            <p>
              AppThai Theme - สร้างด้วย Next.js, TypeScript, Tailwind CSS และ
              Hero UI
            </p>
          </div>

          {/* Manual Section */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="p-8 bg-white">
              <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
                คู่มือการใช้งาน
              </h2>

              <div className="space-y-8">
                {/* How to view different themes */}
                <div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-3 flex items-center">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      1
                    </span>
                    วิธีดูธีมต่างๆ
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    คลิกที่ปุ่ม &ldquo;ดูธีม...&rdquo; ในการ์ดธีมที่ต้องการ
                    เพื่อเข้าสู่หน้าตัวอย่างของธีมนั้นๆ
                    แต่ละธีมจะแสดงตัวอย่างธุรกิจที่แตกต่างกันพร้อมสีสันและการออกแบบที่เป็นเอกลักษณ์
                  </p>
                </div>

                {/* How to change colors */}
                <div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-3 flex items-center">
                    <span className="bg-green-100 text-green-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      2
                    </span>
                    วิธีเปลี่ยนสีธีม
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    ในแต่ละหน้าธีม คุณจะพบปุ่มเปลี่ยนสีที่มุมล่างขวาของหน้าจอ:
                  </p>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                    <li>คลิกที่ปุ่มกลมสีต่างๆ เพื่อเปลี่ยนชุดสีของธีม</li>
                    <li>แต่ละธีมมีตัวเลือกสี 3-4 แบบให้เลือก</li>
                    <li>สีจะเปลี่ยนแปลงทันทีทั่วทั้งหน้าเว็บ</li>
                    <li>ลองคลิกสีต่างๆ เพื่อดูความแตกต่าง</li>
                  </ul>
                </div>

                {/* How to inspect in mobile mode */}
                <div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-3 flex items-center">
                    <span className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      3
                    </span>
                    วิธีดูในโหมดมือถือ
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    เพื่อดูว่าเว็บไซต์จะแสดงผลอย่างไรในมือถือ:
                  </p>

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-slate-700 mb-2">
                      สำหรับ Google Chrome:
                    </h4>
                    <ol className="list-decimal list-inside text-slate-600 space-y-1 ml-2">
                      <li>
                        กดปุ่ม F12 หรือคลิกขวาแล้วเลือก &ldquo;ตรวจสอบ&rdquo;
                        (Inspect)
                      </li>
                      <li>
                        คลิกไอคอนมือถือ 📱 ที่แถบเครื่องมือ หรือกด Ctrl+Shift+M
                      </li>
                      <li>เลือกขนาดหน้าจอมือถือจากเมนู dropdown</li>
                      <li>หน้าเว็บจะแสดงผลในโหมดมือถือ</li>
                    </ol>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-700 mb-2">
                      สำหรับ Microsoft Edge:
                    </h4>
                    <ol className="list-decimal list-inside text-slate-600 space-y-1 ml-2">
                      <li>
                        กดปุ่ม F12 หรือคลิกขวาแล้วเลือก &ldquo;ตรวจสอบ&rdquo;
                        (Inspect)
                      </li>
                      <li>
                        คลิกไอคอน &ldquo;Toggle device emulation&rdquo; 📱
                      </li>
                      <li>เลือกอุปกรณ์มือถือที่ต้องการจากรายการ</li>
                      <li>หน้าเว็บจะปรับให้เหมาะกับหน้าจอมือถือ</li>
                    </ol>
                  </div>
                </div>

                {/* Additional tips */}
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">
                    💡 เทิปเพิ่มเติม
                  </h3>
                  <ul className="list-disc list-inside text-blue-700 space-y-2">
                    <li>ลองเปลี่ยนสีในโหมดมือถือเพื่อดูความแตกต่าง</li>
                    <li>
                      แต่ละธีมออกแบบมาให้ responsive
                      ทำงานได้ดีทั้งในคอมพิวเตอร์และมือถือ
                    </li>
                    <li>
                      สามารถใช้ธีมเหล่านี้เป็นแรงบันดาลใจสำหรับเว็บไซต์ของคุณเอง
                    </li>
                    <li>
                      หากต้องการดูรายละเอียดโค้ด สามารถตรวจสอบ source code
                      ได้ผ่าน Developer Tools
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }
}
