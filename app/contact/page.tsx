import Reveal from "@/app/components/Reveal";
import ContactForm from "@/app/components/ContactForm";
import WhenNear from "@/app/components/effects/WhenNear";
import { contact } from "@/app/data/site";

const ways = [
  { label: "WhatsApp", value: contact.phoneDisplay, href: contact.whatsapp },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "LinkedIn", value: "bright-anyawe", href: contact.linkedin },
  { label: "GitHub", value: "Bright-Anyawe", href: contact.github },
];

export default function Contact() {
  return (
    <>
    <section className="bg-sun">
      <div className="shell grid gap-14 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <Reveal now className="lg:col-span-6">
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
        <Reveal now order={1} className="lg:col-span-6"><ContactForm /></Reveal>
      </div>
    </section>
    <section className="section overflow-hidden bg-sky" aria-labelledby="where">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="where" className="h-section">From Tema to wherever you are</h2>
          <p className="lead mt-7 max-w-[36ch]">I work from Tema, on Ghana time, which is the same as GMT all year. Calls and files travel; I am a message away.</p>
        </Reveal>
        <WhenNear effect="globe" className="mx-auto aspect-square w-full max-w-[720px] lg:col-span-7" />
      </div>
    </section>
    </>
  );
}
