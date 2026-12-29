import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/components/Reveal";
import { contact, education, experience, stack } from "@/app/data/site";

export default function About() {
  return (
    <>
      <section className="bg-sky">
        <div className="shell grid gap-10 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-20">
          <Reveal now className="lg:col-span-7 lg:pb-20">
            <h1 className="h-page">I build it, then protect it</h1>
            <div className="lead mt-9 max-w-[52ch] space-y-5">
              <p>I am Bright Anyawe, a full-stack developer in Tema, Ghana. As a boy I wanted to know how software and games worked. I kept asking until I could build them.</p>
              <p>Today I run Optisware and serve as CTO and IT Manager at Benbax Ventures. The work is mostly systems people rely on: rides, attendance, school fees, bookings.</p>
              <p>Building those made me care about protecting them, so I am training in cybersecurity alongside the code.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={contact.resume} download="Anyawe-Bright-Resume.pdf" className="btn-ink">Download résumé</a>
              <Link href="/contact" className="btn bg-white text-ink hover:bg-sun">Contact me</Link>
            </div>
          </Reveal>
          <Reveal now order={1} className="self-end overflow-hidden lg:col-span-5">
            <Image src="/work/bright-anyawe.webp" alt="Bright Anyawe, arms folded, in a white shirt and dark tie" width={1077} height={1280} priority sizes="(min-width: 1024px) 40vw, 100vw" className="settle h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="experience">
        <div className="shell">
          <Reveal><h2 id="experience" className="h-section">Where I have worked</h2></Reveal>
          <div className="mt-14 space-y-14 lg:mt-20 lg:space-y-24">
            {experience.map((job) => (
              <Reveal key={job.company} className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-5">
                  <h3 className="h-item lg:text-4xl">{job.company}</h3>
                  <p className="mt-2 text-lg font-semibold">{job.role}</p>
                  <p className="text-lg">{job.years}</p>
                  {job.url && <a href={job.url} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block" aria-label={`Visit ${job.company}`}>Visit site</a>}
                </div>
                <ul className="lead space-y-4 lg:col-span-7">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white" aria-labelledby="tools">
        <div className="shell">
          <Reveal><h2 id="tools" className="h-section">Tools I reach for</h2></Reveal>
          <dl className="mt-14 space-y-4">
            {stack.map((s) => (
              <Reveal key={s.title} className="grid gap-2 bg-ink-soft p-6 md:p-8 lg:grid-cols-12 lg:gap-8">
                <dt className="h-item lg:col-span-4">{s.title}</dt>
                <dd className="lead lg:col-span-8">{s.items}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-sun" aria-labelledby="education">
        <div className="shell">
          <Reveal><h2 id="education" className="h-section">What I have studied</h2></Reveal>
          <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {education.map((e, i) => (
              <Reveal key={e.title} order={i}>
                <h3 className="h-item">{e.title}</h3>
                <p className="mt-3 font-semibold">{e.place}, {e.years.replace("Completed", "completed")}</p>
                <p className="mt-3 text-lg">{e.detail}</p>
                {e.url && <a href={e.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">Verify on Coursera</a>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
