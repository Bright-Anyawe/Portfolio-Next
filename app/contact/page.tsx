import Reveal from "@/app/components/Reveal";
import ContactForm from "@/app/components/ContactForm";
import { contact } from "@/app/data/site";

const ways = [
  { label: "WhatsApp", value: contact.phoneDisplay, href: contact.whatsapp },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "LinkedIn", value: "bright-anyawe", href: contact.linkedin },
  { label: "GitHub", value: "Bright-Anyawe", href: contact.github },
];

export default function Contact() {
  return (
    <section className="bg-sun">
      <div className="shell grid gap-14 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <Reveal className="lg:col-span-6">
          <h1 className="h-page">Start with a message</h1>
          <p className="lead mt-8 max-w-[38ch]">WhatsApp is the fastest. I am based in Tema and open to remote work, full-time or contract.</p>
          <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {ways.map((w) => (
              <div key={w.label}>
                <dt className="font-semibold">{w.label}</dt>
                <dd className="mt-1 text-lg"><a href={w.href} target="_blank" rel="noopener noreferrer" className="link break-words">{w.value}</a></dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal order={1} className="lg:col-span-6"><ContactForm /></Reveal>
      </div>
    </section>
  );
}
