import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/app/components/Reveal";
import { serviceBySlug, services } from "@/app/data/services";
import { formatDualPrice } from "@/app/utils/currency";
import { generateWhatsAppQuoteURL } from "@/app/utils/whatsapp";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const service = serviceBySlug(params.slug);
  if (!service) return {};
  return {
    title: `${service.title} in Tema, Ghana | Bright Anyawe, Optisware`,
    description: service.intro,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServicePage({ params }: Props) {
  const service = serviceBySlug(params.slug);
  if (!service) notFound();
  return (
    <>
      <section className="bg-sky">
        <div className="shell py-16 lg:py-24">
          <Reveal now>
            <h1 className="h-page">{service.title}</h1>
            <p className="lead mt-7 max-w-[44ch]">{service.intro}</p>
            <a href={generateWhatsAppQuoteURL({ service: service.quoteName })} target="_blank" rel="noopener noreferrer" className="btn-ink mt-9">Ask for a quote on WhatsApp</a>
          </Reveal>
        </div>
      </section>
      <section className="section bg-ink text-white" aria-labelledby="included">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5"><h2 id="included" className="h-section">What it covers</h2></Reveal>
          <ul className="space-y-5 lg:col-span-7">
            {service.includes.map((item) => <li key={item}><Reveal><p className="h-item lg:text-3xl">{item}</p></Reveal></li>)}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="packages">
        <div className="shell">
          <Reveal><h2 id="packages" className="h-section">Packages and prices</h2></Reveal>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {service.packages.map((p, i) => {
              const price = formatDualPrice(p.usd);
              return (
                <Reveal key={p.name} order={i} className={`flex flex-col p-7 md:p-9 ${p.popular ? "bg-sun" : "bg-white"}`}>
                  <h3 className="h-item">{p.name}</h3>
                  <p className="display mt-6 text-5xl">{p.from ? "From " : ""}{price.usd}</p>
                  <p className="mt-2 text-lg">About {price.ghs}</p>
                  <p className="mt-5 text-lg">{p.summary}.</p>
                  <ul className="mb-9 mt-6 space-y-2">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <a href={generateWhatsAppQuoteURL({ service: service.quoteName, package: p.name })} target="_blank" rel="noopener noreferrer" className="btn-ink mt-auto">Choose {p.name}</a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
