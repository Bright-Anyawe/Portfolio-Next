import Link from "next/link";
import { contact, moreNav, nav } from "@/app/data/site";
import Reveal from "./Reveal";
import WhenNear from "./effects/WhenNear";

const links = [
  { href: contact.github, label: "GitHub" },
  { href: contact.linkedin, label: "LinkedIn" },
  { href: contact.x, label: "X" },
  { href: contact.medium, label: "Medium" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <WhenNear effect="fluid" desktopOnly className="pointer-events-none absolute inset-0" />
      <div className="shell relative pb-8 pt-20 lg:pt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="h-section">Tell me what you need built</h2>
            <p className="lead mt-6 max-w-[38ch]">Describe it in a sentence or two. I am in Tema, and I work with teams anywhere.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-sun">Message on WhatsApp</a>
              <a href={`mailto:${contact.email}`} className="btn-dark">{contact.email}</a>
            </div>
          </Reveal>
          <Reveal order={1} className="grid grid-cols-2 gap-8 text-lg lg:col-span-4 lg:col-start-9">
            <ul className="space-y-3">
              {[...nav, ...moreNav].map((l) => (
                <li key={l.href}><Link href={l.href} className="decoration-2 underline-offset-4 hover:underline">{l.label}</Link></li>
              ))}
            </ul>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="decoration-2 underline-offset-4 hover:underline">{l.label}</a></li>
              ))}
              <li><a href={contact.resume} download="Anyawe-Bright-Resume.pdf" className="decoration-2 underline-offset-4 hover:underline">Résumé</a></li>
              <li><a href={`tel:${contact.phoneInternational}`} className="decoration-2 underline-offset-4 hover:underline">{contact.phoneDisplay}</a></li>
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-20 lg:mt-28">
          <p aria-hidden className="display whitespace-nowrap text-[10.9vw] leading-[0.9] text-sun 2xl:text-[168px]">Bright Anyawe</p>
        </Reveal>
        <p className="mt-6">© {new Date().getFullYear()} Bright Anyawe. Tema, Ghana.</p>
      </div>
    </footer>
  );
}
