import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LevelUP",
    short_name: "LevelUP",
    description: "LevelUP — The Jeremiah Generation",
    id: "/dashboard",
    start_url: "/dashboard",
    scope: "/",
    lang: "id",
    orientation: "portrait",
    display: "standalone",
    background_color: "#950001",
    theme_color: "#950001",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
