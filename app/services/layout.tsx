import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services and prices | Bright Anyawe, Optisware",
  description: "Web development, mobile apps, design, video, marketing and cybersecurity from Bright Anyawe in Tema, Ghana, with prices.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services and prices | Bright Anyawe, Optisware", description: "Web development, mobile apps, design, video, marketing and cybersecurity from Bright Anyawe in Tema, Ghana, with prices.", images: "/assets/optimize.jpeg" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
