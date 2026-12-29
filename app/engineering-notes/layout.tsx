import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering notes | Bright Anyawe",
  description: "How Bright Anyawe builds software: data integrity, offline use, clear errors and small releases.",
  alternates: { canonical: "/engineering-notes" },
  openGraph: { title: "Engineering notes | Bright Anyawe", description: "How Bright Anyawe builds software: data integrity, offline use, clear errors and small releases.", images: "/assets/optimize.jpeg" },
};

export default function EngineeringNotesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
