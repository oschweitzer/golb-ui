import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    short_name: "Golb",
    name: "Golb",
    icons: [{ src: "/blog512.png", type: "image/png", sizes: "512x512" }],
    start_url: "/",
    display: "standalone",
    theme_color: "#2b2d42",
    background_color: "#ffffff",
  };
}
