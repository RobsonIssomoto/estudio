import Image from "next/image";
import type { Project } from "@/content/projects";
import { ButtonLink } from "./button-link";

export function ProjectCard({ project }: { project: Project }) {
  const soon = !project.url;

  return (
    <article
      className={`border-border overflow-hidden rounded-2xl border ${soon ? "border-dashed" : ""}`}
    >
      <div className="bg-secondary relative aspect-[16/10]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Página do projeto ${project.title}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <span className="font-display text-primary grid h-full place-items-center text-xl">
            {soon ? "Em breve" : project.niche}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl">{project.title}</h3>
        <p className="text-muted-foreground mt-1 text-base">{project.niche}</p>
        <p className="mt-3">{project.summary}</p>
        {soon ? (
          <p className="text-muted-foreground mt-4 text-base">Em construção.</p>
        ) : (
          <ButtonLink
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5"
            aria-label={`Ver projeto ${project.title} (abre em nova aba)`}
          >
            Ver projeto
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
