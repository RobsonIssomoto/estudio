import Image from "next/image";
import type { Project } from "@/content/projects";
import { ButtonLink } from "./button-link";

export function ProjectCard({ project }: { project: Project }) {
  const soon = !project.url;

  return (
    <article
      className={`border-border bg-card overflow-hidden rounded-3xl border ${soon ? "border-dashed" : ""}`}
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
          <span className="font-display text-secondary-foreground grid h-full place-items-center text-xl">
            {soon ? "Em breve" : project.niche}
          </span>
        )}
      </div>
      <div className="p-7">
        <p className="text-primary text-sm font-bold tracking-widest uppercase">{project.niche}</p>
        <h2 className="mt-1 text-2xl">{project.title}</h2>
        <p className="text-muted-foreground mt-3">{project.summary}</p>
        {project.stack.length > 0 && (
          <ul aria-label="Tecnologias" className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
        {soon ? (
          <p className="text-muted-foreground mt-5 text-base">Em construção.</p>
        ) : (
          <ButtonLink
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6"
            aria-label={`Ver projeto ${project.title} (abre em nova aba)`}
          >
            Ver projeto
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
