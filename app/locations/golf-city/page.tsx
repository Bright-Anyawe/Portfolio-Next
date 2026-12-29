import type { Metadata } from "next";
import LocationPage from "@/app/components/LocationPage";

export const metadata: Metadata = {
  title: "Web and app developer in Golf City, Ghana | Bright Anyawe",
  description: "Websites, mobile apps and business systems for schools, shops and lodges in Golf City, built by Bright Anyawe of Optisware.",
  alternates: { canonical: "/locations/golf-city" },
};

export default function GolfCityPage() {
  return <LocationPage place="Golf City" slug="golf-city" intro="I work a short trip from you in Tema. We can meet in person, or do everything over WhatsApp." />;
}
