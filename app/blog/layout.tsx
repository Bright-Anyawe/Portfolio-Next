import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing | Bright Anyawe",
  description: "Stories and lessons by Bright Anyawe about people, work and character.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Writing | Bright Anyawe", description: "Stories and lessons by Bright Anyawe about people, work and character.", images: "/assets/optimize.jpeg" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
