import Link from "next/link";
import Reveal from "@/app/components/Reveal";
import QuoteCalculator from "@/app/components/QuoteCalculator";
import { services } from "@/app/data/services";
import { formatDualPrice } from "@/app/utils/currency";

export default function Services() {
  return (
    <>
      <section className="bg-sky">
        <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Reveal now className="lg:col-span-8"><h1 className="h-page">What I can do for you</h1></Reveal>
          <Reveal now order={1} className="lg:col-span-4"><p className="lead">Software first, with the design and marketing to launch it. Delivered through Optisware.</p></Reveal>
        </div>
      </section>
      <section className="section" aria-label="Services">
        <ul className="shell grid gap-4 lg:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.slug} className={i === 0 ? "lg:col-span-2" : ""}>
              <Reveal order={i % 2} className="h-full">
                <Link href={`/services/${s.slug}`} className={`group flex h-full flex-col justify-between gap-10 p-7 transition-colors duration-200 md:p-10 ${i === 0 ? "bg-ink text-white hover:bg-ink-soft" : "bg-white hover:bg-sun"}`}>
                  <div>
                    <h2 className="h-section">{s.title}</h2>
                    <p className="lead mt-4 max-w-[44ch]">{s.intro}</p>
                  </div>
                  <p className="text-lg font-semibold">From {formatDualPrice(s.packages[0].usd).display}</p>
                </Link>
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal order={1} className="h-full">
              <Link href="/security" className="flex h-full flex-col justify-between gap-10 bg-sun p-7 transition-colors duration-200 hover:bg-white md:p-10">
                <div>
                  <h2 className="h-section">Cybersecurity</h2>
                  <p className="lead mt-4 max-w-[44ch]">A review of your website or app, a plain list of what to fix, and the fixes themselves.</p>
                </div>
                <p className="text-lg font-semibold">Quoted after a first look</p>
              </Link>
            </Reveal>
          </li>
        </ul>
      </section>
      <QuoteCalculator />
    </>
  );
}
