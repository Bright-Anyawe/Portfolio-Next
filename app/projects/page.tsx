import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import PanShot from "@/app/components/PanShot";
import CountUp from "@/app/components/CountUp";
import { projects, type Project } from "@/app/data/work";

const of = (kind: Project["kind"]) => projects.filter((p) => p.kind === kind);

function Links({ project }: { project: Project }) {
  if (!project.live && !project.code) return null;
  return (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      {project.live && <a className="link" href={project.live} target="_blank" rel="noopener noreferrer">Open {project.title}</a>}
      {project.code && <a className="link" href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${project.title}`}>Source code</a>}
    </p>
  );
}

export default function Projects() {
  const [benbax, geoattend, ...systems] = of("product");
  return (
    <>
      <section className="bg-sky">
        <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Reveal now className="lg:col-span-8"><h1 className="h-page"><CountUp to={projects.length} /> products and websites</h1></Reveal>
          <Reveal now order={1} className="lg:col-span-4"><p className="lead">Work from Benbax Ventures, Optisware and my own bench. Most of it is live, so open it and try it.</p></Reveal>
        </div>
      </section>

      <section className="section bg-ink text-white" aria-labelledby="products">
        <div className="shell">
          <Reveal><h2 id="products" className="h-section">Products and business systems</h2></Reveal>
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-8">
              <Image src={benbax.image!.src} alt={benbax.image!.alt} width={1080} height={608} sizes="(min-width: 1024px) 64vw, 100vw" className="h-auto w-full" />
              <h3 className="h-item mt-6">{benbax.title}</h3>
              <p className="mt-2 max-w-[60ch] text-lg">{benbax.summary}</p>
              <p className="mt-2">{benbax.stack}</p>
              <Links project={benbax} />
            </Reveal>
            <Reveal order={1} className="lg:col-span-4">
              <div className="overflow-hidden bg-sun px-10 pt-10 lg:aspect-[540/608]">
                <Image src={geoattend.image!.src} alt={geoattend.image!.alt} width={532} height={1170} sizes="(min-width: 1024px) 26vw, 80vw" className="h-auto w-full max-lg:mx-auto max-lg:max-w-[260px]" />
              </div>
              <h3 className="h-item mt-6">{geoattend.title}</h3>
              <p className="mt-2 text-lg">{geoattend.summary}</p>
              <p className="mt-2">{geoattend.stack}</p>
              <Links project={geoattend} />
            </Reveal>
          </div>
          <div className="mt-20 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
            {systems.map((p, i) => (
              <Reveal key={p.slug} order={i % 3} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <h3 className="h-item">{p.title}</h3>
                <p className="mt-2 max-w-[46ch] text-lg">{p.summary}</p>
                <p className="mt-2">{p.stack}</p>
                <Links project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="websites">
        <div className="shell">
          <Reveal><h2 id="websites" className="h-section">Websites for real businesses</h2></Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-16 lg:mt-20 lg:grid-cols-12">
            {of("website").map((p, i, all) => {
              const last = i === all.length - 1;
              const wide = i % 4 === 0 || i % 4 === 3;
              return (
                <Reveal key={p.slug} className={last ? "lg:col-span-12" : wide ? "lg:col-span-7" : "lg:col-span-5"}>
                  <a href={p.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
                    <PanShot image={p.image!} ratio={p.image!.height < 1000 ? 16 / 9 : wide ? 16 / 10 : 8 / 7} sizes={last ? "100vw" : "(min-width: 1024px) 55vw, 100vw"} />
                  </a>
                  <h3 className="h-item mt-5">{p.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-lg">{p.summary}</p>
                  <p className="mt-2">{p.stack}</p>
                  <Links project={p} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-sky" aria-labelledby="earlier">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4"><h2 id="earlier" className="h-section lg:sticky lg:top-28">Where I started</h2></Reveal>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {of("earlier").map((p, i) => (
              <li key={p.slug}>
                <Reveal order={i % 2}>
                  <h3 className="h-item">{p.title}</h3>
                  <p className="mt-2">{p.summary}</p>
                  <Links project={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
