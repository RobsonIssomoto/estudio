import { PageTransition } from "@/components/page-transition";
import type { Metadata } from "next";
import { NextPage } from "@/components/next-page";
import { ProjectCard } from "@/components/project-card";
import { Eyebrow } from "@/components/section";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Sites e páginas feitos pelo estúdio para negócios como o seu.",
};

export default function ProjetosPage() {
  return (
    <PageTransition>
      <main>
        <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
          <Eyebrow>Portfólio</Eyebrow>
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-extrabold">Projetos</h1>
          <p className="text-muted-foreground mt-5 max-w-[52ch] text-xl">
            Cada projeto é feito sob medida para o negócio. Aqui ficam os que já estão no ar e os
            que estão a caminho.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
        <NextPage href="/sobre" label="Conheça o estúdio" />
      </main>
    </PageTransition>
  );
}
