import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AppThai Theme - ตัวอย่างธีมไทย",
    template: "%s | AppThai Theme",
  },
  description:
    "สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท พร้อมแผนที่ Google Maps ของประเทศไทยและคู่มือการใช้งานภาษาไทย",
  keywords: [
    "Thai themes",
    "ธีมไทย",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "HeroUI",
    "Thai design",
    "การออกแบบไทย",
    "Google Maps Thailand",
    "responsive design",
  ],
  authors: [{ name: "AppThai Theme Developer" }],
  creator: "AppThai Theme",
  metadataBase: new URL("https://appthai-theme.vercel.app"),
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: "https://appthai-theme.vercel.app",
    title: "AppThai Theme - ตัวอย่างธีมไทย",
    description:
      "สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท พร้อมแผนที่ Google Maps ของประเทศไทยและคู่มือการใช้งานภาษาไทย",
    siteName: "AppThai Theme",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AppThai Theme - ตัวอย่างธีมไทย",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AppThai Theme - ตัวอย่างธีมไทย",
    description:
      "สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท พร้อมแผนที่ Google Maps ของประเทศไทยและคู่มือการใช้งานภาษาไทย",
    creator: "@appthaidesign",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://appthai-theme.vercel.app",
  },
  category: "Design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
