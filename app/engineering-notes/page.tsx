import Link from "next/link";
import Reveal from "@/app/components/Reveal";

const notes = [
  {
    title: "Start from the person using it",
    body: "I write the user's steps first, then the data model, then the screens. GeoAttend's home screen is one large sign-in button, because staff at the gate have one thing to do.",
  },
  {
    title: "Let the database keep the promises",
    body: "Rules that must never break belong close to the data: row-level security for tenants, row locks for money, unique constraints for anything that must happen once. Application checks come second.",
  },
  {
    title: "Record, never erase",
    body: "In SchoolPay a wrong payment is reversed with a reason, not deleted. Past terms are frozen, so an old report always prints the same numbers.",
  },
  {
    title: "Design for the bad connection",
    body: "Phones here drop off the network. SpendWise saves an expense offline and syncs it later. Benbax Go allows a short grace period when a reply is lost on the way back to the phone.",
  },
  {
    title: "Say what went wrong",
    body: "Every screen gets a loading, empty and error state, and each error says what to do next. If the assistant on this site loses its AI provider, it still answers from what it knows about me.",
  },
  {
    title: "Ship small, then look again",
    body: "I release small changes and watch them in use. AI tools help me move faster. I read, test and own everything that goes out.",
  },
];

export default function EngineeringNotesPage() {
  return (
    <>
      <section className="bg-sky">
        <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Reveal now className="lg:col-span-8"><h1 className="h-page">How I build things that last</h1></Reveal>
          <Reveal now order={1} className="lg:col-span-4"><p className="lead">Six habits, each with the project that taught it to me.</p></Reveal>
        </div>
      </section>
      <section className="section" aria-label="Notes">
        <div className="shell space-y-14 lg:space-y-24">
          {notes.map((n) => (
            <Reveal key={n.title} className="grid gap-4 lg:grid-cols-12 lg:gap-8">
              <h2 className="h-item lg:col-span-5 lg:text-4xl">{n.title}</h2>
              <p className="lead lg:col-span-7">{n.body}</p>
            </Reveal>
          ))}
          <Reveal><Link href="/projects" className="btn-ink">See the projects</Link></Reveal>
        </div>
      </section>
    </>
  );
}
