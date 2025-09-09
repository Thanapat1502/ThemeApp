# AppThai Theme - ตัวอย่างธีมไทย

สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท พร้อมแผนที่ Google Maps ของประเทศไทยและคู่มือการใช้งานภาษาไทย

A modern Thai-focused theme showcase built with Next.js 15, TypeScript, Tailwind CSS 3.4.5, and HeroUI components, featuring 6 different business themes with Google Maps integration and comprehensive Thai language support.

## 🚀 Features

- 🇹🇭 **6 Thai Business Themes** - Minimalist, Thai Luxury, Professional, Tropical, Elegant Glass, Formal
- 🗺️ **Google Maps Integration** - Real Thailand locations across Bangkok and Phuket
- 🌐 **Full Thai Language Support** - Complete Thai translation with cultural context
- 🎨 **Dynamic Color Switching** - 3-4 color variations per theme
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- 📖 **Thai User Manual** - Complete usage instructions in Thai
- ⚡ **Next.js 15** with App Router and TypeScript
- 🎯 **HeroUI Components** with Tailwind CSS styling
- 🔍 **SEO Optimized** for Thai and international audiences

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4.5
- **UI Components:** HeroUI
- **Theme Management:** next-themes
- **Font:** Geist Sans & Geist Mono
- **Zustan:** For stage menagment

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/Thanapat1502/ThemeApp.git

```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout with SEO metadata
│   ├── page.tsx             # Home page with HeroUI showcase
│   ├── providers.tsx        # HeroUI and theme providers
│   ├── sitemap.ts           # Dynamic sitemap generation
│   └── manifest.ts          # PWA manifest
├── components/              # Reusable components (add your own)
└── lib/                     # Utility functions (add your own)
```

## 🎨 Customization

### Theme Configuration

The project includes a comprehensive theme setup in `tailwind.config.ts` with HeroUI integration.

### SEO Configuration

Update the metadata in `src/app/layout.tsx` to match your project:

- Update `metadataBase` URL
- Modify OpenGraph and Twitter card settings
- Update site name and descriptions

### HeroUI Components

All HeroUI components are available. Check the [HeroUI documentation](https://heroui.com/docs) for usage examples.

## 📖 Usage Manual / คู่มือการใช้งาน

### ☀️ Viewing Different Themes / ดูธีมต่างๆ

1. Click any theme card on the home page / คลิกการ์ดธีมใดๆ ในหน้าแรก
2. Each theme shows a different business type / แต่ละธีมแสดงประเภทธุรกิจที่แตกต่างกัน

### 🎨 Changing Colors / เปลี่ยนสี

1. Look for color picker buttons at bottom-right / มองหาปุ่มเปลี่ยนสีที่มุมล่างขวา
2. Click different colored circles to change theme colors / คลิกวงกลมสีต่างๆ เพื่อเปลี่ยนสีธีม
3. Each theme has 3-4 color variations / แต่ละธีมมีสี 3-4 แบบให้เลือก

### 📱 Mobile View / ดูในมือถือ

**Google Chrome:**

1. Press F12 or right-click → "Inspect" / กด F12 หรือคลิกขวา → "ตรวจสอบ"
2. Click mobile icon 📱 or press Ctrl+Shift+M / คลิกไอคอนมือถือ 📱 หรือกด Ctrl+Shift+M
3. Select mobile device size / เลือกขนาดหน้าจอมือถือ

**Microsoft Edge:**

1. Press F12 or right-click → "Inspect" / กด F12 หรือคลิกขวา → "ตรวจสอบ"
2. Click "Toggle device emulation" 📱 / คลิก "Toggle device emulation" 📱
3. Choose mobile device from list / เลือกอุปกรณ์มือถือจากรายการ

### 🗺️ Google Maps

- All themes show real Thailand locations / ทุกธีมแสดงสถานที่จริงในประเทศไทย
- Maps are fully interactive with zoom and navigation / แผนที่ใช้งานได้เต็มรูปแบบ

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [HeroUI Documentation](https://heroui.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🌐 Live Website
See live website for yourself 👉 [ThemeApp](https://theme-app-beige.vercel.app/)

## 📄 License

This project is licensed under the MIT License.
