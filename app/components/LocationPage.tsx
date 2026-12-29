import Link from "next/link";
import Reveal from "./Reveal";
import PanShot from "./PanShot";
import { bySlug } from "@/app/data/work";
import { contact, SITE_URL } from "@/app/data/site";

/** Landing page for people searching for a developer in one town. */
export default function LocationPage({ place, slug, intro }: { place: string; slug: string; intro: string }) {
  const local = [bySlug("dot-anne"), bySlug("golden-treasures")];
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Web and app developer in ${place}`,
    url: `${SITE_URL}/locations/${slug}`,
    mainEntity: {
      "@type": "ProfessionalService",
      name: "Optisware",
      telephone: contact.phoneInternational,
      address: { "@type": "PostalAddress", addressLocality: "Tema", addressRegion: "Greater Accra", addressCountry: "GH" },
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-sky">
        <div className="shell py-16 lg:py-24">
          <Reveal now>
            <h1 className="h-page">A developer in {place}</h1>
            <p className="lead mt-7 max-w-[46ch]">{intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ink">Message on WhatsApp</a>
              <Link href="/services" className="btn bg-white text-ink hover:bg-sun">See services and prices</Link>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section" aria-labelledby="local">
        <div className="shell">
          <Reveal><h2 id="local" className="h-section">Built for neighbours</h2></Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {local.map((p, i) => (
              <Reveal key={p.slug} order={i}>
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="group block">
                  <PanShot image={p.image!} ratio={16 / 9} sizes="(min-width: 1024px) 50vw, 100vw" />
                  <h3 className="h-item mt-5 decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg">{p.summary}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
