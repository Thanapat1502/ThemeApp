import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AppThai Theme - ตัวอย่างธีมไทย",
    short_name: "AppThai",
    description:
      "สำรวจธีมการออกแบบ 6 แบบที่แตกต่างกันสำหรับธุรกิจหลากหลายประเภท พร้อมแผนที่ Google Maps ของประเทศไทยและคู่มือการใช้งานภาษาไทย",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f59e0b",
    lang: "th",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["design", "business", "productivity"],
  };
}
