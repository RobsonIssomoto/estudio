import { PageTransition } from "@/components/page-transition";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { ProjectCase } from "@/components/project-case";
import { Eyebrow } from "@/components/section";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Sites e páginas feitos pelo estúdio para negócios como o seu.",
};

const live = projects.filter((p) => p.url);
const niches = [...new Set(projects.map((p) => p.niche))];

export default function ProjetosPage() {
  return (
    <PageTransition>
      <main>
        {/* Topo em duas colunas: título à esquerda, números do portfólio à direita. */}
        <section className="mx-auto grid max-w-6xl gap-10 px-6 pt-16 pb-16 md:grid-cols-[1fr_auto] md:items-end md:pt-24">
          <div>
            <Eyebrow>Portfólio</Eyebrow>
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-extrabold">
              Projetos
            </h1>
            <p className="text-muted-foreground mt-5 max-w-[48ch] text-xl">
              Cada projeto é feito sob medida para o negócio. Abra a prévia ao vivo e veja como fica
              no computador e no celular.
            </p>
          </div>
          <dl className="border-border flex gap-10 border-t pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <div>
              <dt className="text-muted-foreground text-sm font-bold tracking-widest uppercase">
                No ar
              </dt>
              <dd className="font-display text-primary mt-1 text-5xl font-extrabold">
                {String(live.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm font-bold tracking-widest uppercase">
                Nichos
              </dt>
              <dd className="mt-2 space-y-1 text-lg font-bold">
                {niches.map((n) => (
                  <span key={n} className="block">
                    {n}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <div className="mx-auto max-w-6xl space-y-20 px-6 pb-20 md:space-y-28 md:pb-28">
          {projects.map((project, i) => (
            <ProjectCase key={project.slug} project={project} index={i + 1} reverse={i % 2 === 1} />
          ))}
        </div>

        <CtaBanner variant="proximo" />
      </main>
    </PageTransition>
  );
}
