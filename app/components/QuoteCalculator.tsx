"use client";
import { useState } from "react";
import { services } from "@/app/data/services";
import { formatDualPrice } from "@/app/utils/currency";
import { generateWhatsAppQuoteURL } from "@/app/utils/whatsapp";

const sizes = [
  { name: "Basic", multiplier: 1 },
  { name: "Standard", multiplier: 1.5 },
  { name: "Advanced", multiplier: 2.5 },
  { name: "Enterprise", multiplier: 4 },
];

const extras = [
  { name: "Rush delivery", price: 200 },
  { name: "Six months of support", price: 150 },
  { name: "Advanced search setup", price: 300 },
  { name: "Analytics and tracking", price: 100 },
  { name: "Content writing", price: 250 },
  { name: "Monthly maintenance", price: 100 },
];

const choice = "cursor-pointer bg-white px-5 py-3 font-semibold transition-colors duration-150 hover:bg-sky-deep has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2";

export default function QuoteCalculator() {
  const [slug, setSlug] = useState(services[0].slug);
  const [size, setSize] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);

  const service = services.find((s) => s.slug === slug)!;
  const total = Math.round(service.packages[0].usd * sizes[size].multiplier) + extras.filter((e) => picked.includes(e.name)).reduce((sum, e) => sum + e.price, 0);
  const price = formatDualPrice(total);
  const message = `Size: ${sizes[size].name}. ${picked.length ? `Extras: ${picked.join(", ")}. ` : ""}Site estimate: ${price.display}.`;

  return (
    <section className="section bg-sky" aria-labelledby="estimate">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-10 lg:col-span-7">
          <h2 id="estimate" className="h-section">Estimate your project</h2>
          <fieldset>
            <legend className="h-item mb-4">Service</legend>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <label key={s.slug} className={choice}>
                  <input type="radio" name="service" className="sr-only" checked={slug === s.slug} onChange={() => setSlug(s.slug)} />
                  {s.title}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="h-item mb-4">Size</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s, i) => (
                <label key={s.name} className={choice}>
                  <input type="radio" name="size" className="sr-only" checked={size === i} onChange={() => setSize(i)} />
                  {s.name}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="h-item mb-4">Extras</legend>
            <div className="flex flex-wrap gap-2">
              {extras.map((e) => (
                <label key={e.name} className={choice}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={picked.includes(e.name)}
                    onChange={() => setPicked((p) => (p.includes(e.name) ? p.filter((n) => n !== e.name) : [...p, e.name]))}
                  />
                  {e.name}, ${e.price}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="self-start bg-sun p-8 md:p-10 lg:sticky lg:top-28 lg:col-span-5">
          <div aria-live="polite">
            <p className="text-lg font-semibold">{service.title}, {sizes[size].name.toLowerCase()}</p>
            <p className="display mt-4 text-6xl tabular-nums lg:text-7xl">{price.usd}</p>
            <p className="mt-3 text-xl">About {price.ghs}</p>
          </div>
          <a href={generateWhatsAppQuoteURL({ service: service.quoteName, message })} target="_blank" rel="noopener noreferrer" className="btn-ink mt-9 w-full">Send this on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
