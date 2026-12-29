import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/components/Reveal";
import { contact, education, securityControls, securitySkills } from "@/app/data/site";

export const metadata: Metadata = {
  title: "Cybersecurity | Bright Anyawe, developer in Tema, Ghana",
  description:
    "Bright Anyawe's cybersecurity work: authentication, access control, payment integrity and tenant isolation in shipped products, plus the Cyber Security Journey video series.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  const certificate = education[0];
  return (
    <>
      <section className="bg-ink text-white">
        <div className="shell grid gap-12 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Reveal now className="lg:col-span-7">
            <h1 className="h-page">Security, from the inside</h1>
            <p className="lead mt-8 max-w-[44ch]">I write the code, so I know where it can fail. These are the protections running in products I have shipped, and the skills behind them.</p>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-sun mt-9">Ask for a security review</a>
          </Reveal>
          <Reveal now order={1} className="lg:col-span-5">
            <Image src="/work/cyber-journey.webp" alt="Title card of Day 20 of Bright's Cyber Security Journey: DDoS attack explained" width={1080} height={1080} priority sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="controls">
        <div className="shell">
          <Reveal><h2 id="controls" className="h-section max-w-[16ch]">Protections already in use</h2></Reveal>
          <div className="mt-14 space-y-12 lg:mt-20 lg:space-y-20">
            {securityControls.map((c) => (
              <Reveal key={c.title} className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                <h3 className="h-item lg:col-span-5 lg:text-4xl">{c.title}</h3>
                <div className="lg:col-span-7">
                  <p className="lead">{c.body}</p>
                  <p className="mt-4 font-semibold">In {c.product}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sun" aria-labelledby="skills">
        <div className="shell">
          <Reveal><h2 id="skills" className="h-section">Skills I work with</h2></Reveal>
          <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {securitySkills.map((group, i) => (
              <Reveal key={group.title} order={i}>
                <h3 className="h-item">{group.title}</h3>
                <ul className="mt-5 space-y-2.5 text-lg">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sky" aria-labelledby="learning">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 id="learning" className="h-section">Learning in public</h2>
            <p className="lead mt-7 max-w-[40ch]">My Cyber Security Journey is a daily video series. Each episode takes one idea, such as a DDoS attack, and explains it in plain words.</p>
          </Reveal>
          <Reveal order={1} className="bg-white p-7 md:p-10 lg:col-span-6">
            <h3 className="h-item">{certificate.title}</h3>
            <p className="mt-2 font-semibold">{certificate.place}, {certificate.years.toLowerCase()}</p>
            <p className="mt-4 text-lg">{certificate.detail}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={certificate.url} target="_blank" rel="noopener noreferrer" className="btn-ink">Verify on Coursera</a>
              <Link href="/about" className="link">See my background</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
