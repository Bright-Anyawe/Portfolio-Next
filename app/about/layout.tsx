import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Bright Anyawe | Developer and Optisware founder, Tema",
  description: "Bright Anyawe (Anyawe Bright) is a full-stack developer in Tema, Ghana: founder of Optisware, CTO at Benbax Ventures, and training in cybersecurity.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Bright Anyawe | Developer and Optisware founder, Tema", description: "Bright Anyawe (Anyawe Bright) is a full-stack developer in Tema, Ghana: founder of Optisware, CTO at Benbax Ventures, and training in cybersecurity.", images: "/assets/optimize.jpeg" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
