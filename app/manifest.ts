import type { MetadataRoute } from "next";

/** Gives phones a full-size logo for the home screen and the opening screen, so neither is stretched from the favicon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Bright Anyawe",
    short_name: "Bright",
    description: "Full-stack developer and cybersecurity practitioner in Tema, Ghana.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b1b2b",
    theme_color: "#f5f9fb",
    icons: [
      { src: "/icons/logo-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/logo-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/logo-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/logo-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
