import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_SHORT_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_SHORT_NAME,
    description:
      "Official site for SIAB KLECET (Startup in a Box 2026 / SIABCSE) by C-TEC & Coding Club, Department of CSE, KLE College of Engineering and Technology, Chikodi.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/images/klecetlogo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
