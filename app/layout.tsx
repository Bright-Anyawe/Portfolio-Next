import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://anyawe-optimize.vercel.app";

export const viewport: Viewport = { themeColor: "#f5f9fb" };

export const metadata: Metadata = {
  applicationName: "Bright Anyawe",
  appleWebApp: { title: "Bright Anyawe" },
  metadataBase: new URL(baseUrl),
  title: "Bright Anyawe | Full-stack developer and cybersecurity, Tema, Ghana",
  description:
    "Bright Anyawe (Anyawe Bright) is a full-stack developer and cybersecurity practitioner in Tema, Ghana. Founder of Optisware, maker of GeoAttend, and CTO at Benbax Ventures, building Benbax Go.",
  keywords: [
    "Anyawe Bright",
    "Anyawe",
    "Bright Anyawe",
    "Anya",
    "anyawe",
    "Optisware",
    "Optis",
    "Optimize",
    "Anyawe Optimize",
    "Bright",
    "Software developer Ghana",
    "Software engineer Ghana",
    "Full-stack developer Ghana",
    "Next.js developer Ghana",
    "React developer Ghana",
    "PostgreSQL developer",
    "Prisma developer",
    "Web developer Tema",
    "UI UX designer Ghana",
    "Website design Ghana",
    "AI content creation Ghana",
    "Graphic design Ghana",
    "Mobile app development Ghana",
    "Video editing services Ghana",
    "Social media management Ghana",
    "Digital marketing Ghana",
    "Web development services Tema",
    "Cybersecurity Ghana",
    "Application security Ghana",
    "GeoAttend",
    "Benbax Go",
    "Benbax Ventures",
    "B-K-Numbers",
    "Benbaxco",
    "Cognitionus",
    "Rising Soul School"
  ],
  openGraph: {
    title: "Bright Anyawe | Full-stack developer and cybersecurity",
    description:
      "Ride-hailing, geofenced attendance and school systems, built and secured in Tema, Ghana.",
    url: "https://anyawe-optimize.vercel.app/",
    images: "/assets/optimize.jpeg",
    type: "website",
    locale: "en_GH",
    siteName: "Bright Anyawe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bright Anyawe | Full-stack developer and cybersecurity",
    description:
      "Ride-hailing, geofenced attendance and school systems, built and secured in Tema, Ghana.",
    images: "/assets/optimize.jpeg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "keo4zDdgGMjaoTODbyc0axRGieHN9n3FMmdez30VuWA",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        {/* Content that animates in must still be readable without JavaScript. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bright Anyawe",
              alternateName: ["Anyawe Bright", "Optisware", "Anyawe Optimize", "Anyawe Bright Portfolio"],
              url: "https://anyawe-optimize.vercel.app/",
            }),
          }}
        />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
