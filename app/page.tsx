import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroName from "./components/HeroName";
import LitText from "./components/LitText";
import CountUp from "./components/CountUp";
import Marquee from "./components/effects/Marquee";
import Spotlight from "./components/effects/Spotlight";
import Tilt from "./components/effects/Tilt";
import WhenNear from "./components/effects/WhenNear";
import Reveal from "./components/Reveal";
import PanShot from "./components/PanShot";
import GeofenceDemo from "./components/GeofenceDemo";
import { contact, education, securityControls, SITE_URL } from "./data/site";
import { bySlug, countOf, projects } from "./data/work";
import { services } from "./data/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const benbax = bySlug("benbax-go");
const hrc = bySlug("hrc");
const hrcPortal = bySlug("hrc-portal");
const clients = [
  { project: bySlug("dot-anne"), ratio: 5 / 4, className: "lg:col-span-7" },
  { project: bySlug("waterkings"), ratio: 8 / 9, className: "lg:col-span-5" },
  { project: bySlug("golden-treasures"), ratio: 16 / 9, className: "lg:col-span-5" },
  { project: bySlug("gerald"), ratio: 16 / 10, className: "lg:col-span-7" },
];

const names = [
  ["Benbax Go", "Hedge Resource Centre", "Dot Anne Home Lodge", "GeoAttend", "WaterKingsTech"],
  ["Golden Treasures", "Gerald Photo & Video", "JohnAB Technologies", "Debate Innovation", "SchoolPay"],
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bright Anyawe",
  alternateName: ["Anyawe Bright", "Anyawe", "Anya"],
  url: SITE_URL,
  image: `${SITE_URL}/assets/optimize.jpeg`,
  email: contact.email,
  jobTitle: "Full-stack developer",
  sameAs: [contact.github, contact.linkedin, contact.x, contact.medium],
  knowsAbout: ["Software development", "Cybersecurity", "Application security", "Next.js", "React Native", "PostgreSQL", "Ride-hailing software", "Geofencing"],
  worksFor: [
    { "@type": "Organization", name: "Optisware", url: "https://www.optisware.com/" },
    { "@type": "Organization", name: "Benbax Ventures", url: "https://www.benbaxco.com/" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Tema", addressRegion: "Greater Accra", addressCountry: "GH" },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Optisware",
  founder: { "@type": "Person", name: "Bright Anyawe" },
  image: `${SITE_URL}/assets/optimize.jpeg`,
  url: "https://www.optisware.com/",
  telephone: contact.phoneInternational,
  email: contact.email,
  address: { "@type": "PostalAddress", addressLocality: "Tema", addressRegion: "Greater Accra", addressCountry: "GH" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, businessSchema]) }} />

      <section className="bg-sky lg:grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-12">
        <div className="flex flex-col justify-end px-5 pb-10 pt-10 md:px-8 lg:col-span-8 lg:pb-14 2xl:pl-[calc((100vw-1560px)/2+2rem)]">
          <HeroName lines={["Bright", "Anyawe"]} />
          <p className="lead mt-8 max-w-[44ch] lg:mt-10">
            Full-stack developer and cybersecurity practitioner in Tema, Ghana. I founded Optisware, and I build the Benbax Go ride-hailing platform as CTO at Benbax Ventures.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-ink">See my work</Link>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-sun">Message on WhatsApp</a>
          </div>
        </div>
        <div className="relative aspect-[5/6] overflow-hidden sm:aspect-[4/3] lg:col-span-4 lg:aspect-auto">
          <Image src="/work/bright-anyawe.webp" alt="Bright Anyawe, arms folded, in a white shirt and dark tie" fill priority sizes="(min-width: 1024px) 34vw, 100vw" className="settle object-cover object-[50%_20%]" />
        </div>
      </section>

      <section className="section" aria-label="What I do">
        <div className="shell">
          <LitText className="max-w-[24ch] text-[clamp(2rem,4.6vw,4.5rem)] font-bold leading-[1.12] tracking-[-0.025em] lg:max-w-none">
            I build software for everyday Ghana: the ride across Accra, the morning sign-in at school, the fees paid a little at a time. I design it, write it, ship it and keep it running.
          </LitText>
          <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:items-end lg:gap-8">
            <p className="display lg:col-span-7">
              <CountUp to={projects.length} className="text-[clamp(8rem,25vw,24rem)] leading-[0.78]" />
              <span className="mt-6 block text-[clamp(2.1rem,4.6vw,4.5rem)]">projects built</span>
            </p>
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <p className="lead">{countOf("product")} products and business systems, {countOf("website")} websites, and {countOf("earlier")} earlier builds from when I was starting out.</p>
              <Link href="/projects" className="btn-ink mt-7">See all {projects.length}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white" aria-labelledby="benbax">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 id="benbax" className="h-section">Benbax Go moves people and parcels</h2>
          </Reveal>
          <Reveal order={1} className="lg:col-span-4 lg:col-start-9">
            <p className="lead">{benbax.summary}</p>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <div className="relative overflow-hidden">
              <Image src={benbax.image!.src} alt={benbax.image!.alt} width={1080} height={608} sizes="(min-width: 1024px) 64vw, 100vw" className="h-auto w-full" />
              <WhenNear effect="lens" src={benbax.image!.src} className="absolute inset-0" />
            </div>
          </Reveal>
          <Reveal order={1} className="mx-auto w-3/4 max-w-[330px] lg:col-span-4 lg:w-full">
            <Image src="/work/benbax-go-phone.webp" alt="Benbax Go Driver on a phone, with a ride request from Airport Residential to East Legon" width={800} height={1422} sizes="330px" className="h-auto w-full" />
          </Reveal>
          <Reveal className="lg:col-span-4">
            <h3 className="h-item">Live dispatch</h3>
            <p className="mt-3">Requests go to the next available rider until someone accepts, and the customer watches them arrive on the map.</p>
          </Reveal>
          <Reveal order={1} className="lg:col-span-4">
            <h3 className="h-item">One login, every app</h3>
            <p className="mt-3">The same person can drive, order and run operations. Staff access is a separate permission, checked on the server.</p>
          </Reveal>
          <Reveal order={2} className="lg:col-span-4">
            <a href={benbax.live} target="_blank" rel="noopener noreferrer" className="btn-sun w-full sm:w-auto">Driver app on Google Play</a>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sun" aria-labelledby="geoattend">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal><h2 id="geoattend" className="h-section">GeoAttend knows who is at work</h2></Reveal>
            <Reveal order={1}>
              <p className="lead mt-7 max-w-[36ch]">Optisware&apos;s attendance app signs staff in only when they are at the workplace. Drag the phone to try the rule.</p>
            </Reveal>
            <Reveal order={2} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="https://www.optisware.com/download" target="_blank" rel="noopener noreferrer" className="btn-ink">Get GeoAttend</a>
              <Link href="/security" className="link">How it is secured</Link>
            </Reveal>
            <Reveal order={3} className="mt-12 flex items-start gap-4 md:gap-6">
              {[
                { src: "/work/geoattend-home.webp", alt: "GeoAttend staff home screen, reading within geofence" },
                { src: "/work/geoattend-history.webp", alt: "GeoAttend attendance history, with on-time and late days" },
                { src: "/work/geoattend-qr.webp", alt: "GeoAttend QR code sign-in screen" },
              ].map((s) => (
                <Image key={s.src} src={s.src} alt={s.alt} width={532} height={1170} sizes="(min-width: 1024px) 12vw, 30vw" className="h-auto w-[30%]" />
              ))}
            </Reveal>
          </div>
          <Reveal order={1} className="lg:col-span-7"><GeofenceDemo /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="clients">
        <Marquee label="Built for" rows={names} />
        <div className="shell mt-20 lg:mt-32">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7"><h2 id="clients" className="h-section">Websites that start conversations</h2></Reveal>
            <Reveal order={1} className="lg:col-span-4 lg:col-start-9">
              <p className="lead">A lodge, a phone shop, a school and a wedding studio. Each one ends in a call, a booking or a WhatsApp chat.</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 lg:mt-20 lg:grid-cols-12">
            {clients.map(({ project, ratio, className }) => (
              <Reveal key={project.slug} className={className}>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="group block">
                  <Tilt><PanShot image={project.image!} ratio={ratio} sizes="(min-width: 1024px) 55vw, 100vw" /></Tilt>
                  <h3 className="h-item mt-5 decoration-2 underline-offset-4 group-hover:underline">{project.title}</h3>
                  <p className="mt-2 max-w-[52ch]">{project.summary}</p>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16"><Link href="/projects" className="btn-ink">See all projects</Link></Reveal>
        </div>
      </section>

      <section className="section bg-sky" aria-labelledby="hrc">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7"><h2 id="hrc" className="h-section">HRC Ghana, website and portal</h2></Reveal>
          <Reveal order={1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lead">Hedge Resource Centre trains and advises people and organisations. I built the site that brings clients in, and the portal they work in afterwards.</p>
          </Reveal>
          <Reveal className="lg:col-span-9">
            <a href={hrc.live} target="_blank" rel="noopener noreferrer" className="block" aria-label="Open the HRC Ghana website">
              <PanShot image={hrc.image!} ratio={16 / 10} sizes="(min-width: 1024px) 72vw, 100vw" />
            </a>
          </Reveal>
          <Reveal order={1} className="mx-auto w-3/5 max-w-[300px] lg:col-span-3 lg:w-full lg:max-w-none lg:self-end">
            <Image src="/work/hrc-phone.webp" alt="HRC Ghana website on a phone, headed Professional Development" width={780} height={1688} sizes="(min-width: 1024px) 24vw, 60vw" className="h-auto w-full" />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:self-center">
            <h3 className="h-item">The website</h3>
            <p className="mt-3 text-lg">{hrc.summary}</p>
            <h3 className="h-item mt-8">The portal</h3>
            <p className="mt-3 text-lg">{hrcPortal.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={hrc.live} target="_blank" rel="noopener noreferrer" className="btn-ink">Visit hrcghana.com</a>
              <a href={hrcPortal.live} target="_blank" rel="noopener noreferrer" className="link">Open the portal</a>
            </div>
          </Reveal>
          <Reveal order={1} className="lg:col-span-7">
            <Image src="/work/hrc-portal.webp" alt="HRC Portal welcome page, with a sample project and its progress" width={1440} height={810} sizes="(min-width: 1024px) 56vw, 100vw" className="h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink text-white" aria-labelledby="security">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-6">
              <Reveal><h2 id="security" className="h-section">I build it, then I try to break in</h2></Reveal>
              <Reveal order={1}>
                <p className="lead mt-7 max-w-[40ch]">Security is my second discipline. I hold the Google Cybersecurity Certificate, I review my own systems the way an attacker would, and I teach what I learn on video.</p>
              </Reveal>
              <Reveal order={2} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href="/security" className="btn-sun">See my security work</Link>
                <a href={education[0].url} target="_blank" rel="noopener noreferrer" className="link">Verify the certificate</a>
              </Reveal>
            </div>
            <WhenNear effect="ascii" className="mx-auto min-h-[calc(min(100vw,560px)+12px)] w-full max-w-[560px] lg:col-span-6" />
          </div>
          <Spotlight className="mt-16 grid gap-4 md:grid-cols-2 lg:mt-20">
            {securityControls.slice(0, 4).map((c) => (
              <li key={c.title} className="spot-card p-6 md:p-9">
                <h3 className="h-item">{c.title}</h3>
                <p className="mt-3 text-lg">{c.body}</p>
                <p className="mt-4 font-semibold text-sun">In {c.product}</p>
              </li>
            ))}
          </Spotlight>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-sky" aria-labelledby="optisware">
        <div aria-hidden className="mesh"><i /><i /><i /><i /></div>
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-8">
              <PanShot image={bySlug("optisware-web").image!} ratio={16 / 9} sizes="(min-width: 1024px) 64vw, 100vw" />
            </Reveal>
            <Reveal order={1} className="flex flex-col justify-between gap-8 lg:col-span-4">
              <div>
                <h2 id="optisware" className="h-section">I founded Optisware</h2>
                <p className="lead mt-6">It builds software for small businesses, schools and institutions, and trains new developers.</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="https://www.optisware.com/" target="_blank" rel="noopener noreferrer" className="btn-ink">Visit Optisware</a>
                <a href="https://www.optisware.com/courses" target="_blank" rel="noopener noreferrer" className="link">See the course</a>
              </div>
            </Reveal>
          </div>
          <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Reveal order={i % 3}>
                  <Link href={`/services/${s.slug}`} className="group block">
                    <h3 className="h-item decoration-2 underline-offset-4 group-hover:underline">{s.title}</h3>
                    <p className="mt-2 max-w-[38ch]">{s.intro}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
