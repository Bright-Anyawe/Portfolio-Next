import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Bright Anyawe | Hire a developer in Tema, Ghana",
  description: "Message Bright Anyawe on WhatsApp or by email about a website, app, business system or security review.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Bright Anyawe | Hire a developer in Tema, Ghana", description: "Message Bright Anyawe on WhatsApp or by email about a website, app, business system or security review.", images: "/assets/optimize.jpeg" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
