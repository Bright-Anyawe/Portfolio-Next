import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work | Bright Anyawe: Benbax Go, GeoAttend and client sites",
  description: "Benbax Go, GeoAttend, HRC Portal, SchoolPay and websites for schools, shops and a lodge, built by Bright Anyawe.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Work | Bright Anyawe: Benbax Go, GeoAttend and client sites", description: "Benbax Go, GeoAttend, HRC Portal, SchoolPay and websites for schools, shops and a lodge, built by Bright Anyawe.", images: "/assets/optimize.jpeg" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
