import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Messiah Montessori School",
    short_name: "Messiah Montessori",
    description:
      "Empowering learners in Manso-Antoakrom to discover their God-given talents and fulfill their purpose.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#2c5e43",
    icons: [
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
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
