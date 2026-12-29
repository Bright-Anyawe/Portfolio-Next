import type { Metadata } from "next";
import LocationPage from "@/app/components/LocationPage";

export const metadata: Metadata = {
  title: "Web and app developer in Tema, Ghana | Bright Anyawe",
  description: "Websites, mobile apps and business systems for schools, shops and lodges in Tema, built by Bright Anyawe of Optisware.",
  alternates: { canonical: "/locations/tema" },
};

export default function TemaPage() {
  return <LocationPage place="Tema" slug="tema" intro="I live and work here, so we can meet, look at the problem together and settle the plan the same week." />;
}
