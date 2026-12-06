import Image from "next/image";
import type { Project } from "@/content/projects";
import { ButtonLink } from "./button-link";
import { Icon } from "./icons";
import { LivePreview } from "./live-preview";

/**
 * Estudo de caso em faixa larga: prévia de um lado, detalhes do outro. `reverse` inverte os lados
 * no desktop, para a página alternar em zigue-zague.
 */
export function ProjectCase({
  project,
  index,
  reverse = false,
}: {
  project: Project;
  index: number;
  reverse?: boolean;
}) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr] md:gap-14">
      <div className={`min-w-0 ${reverse ? "md:order-2" : ""}`}>
        {project.url ? (
          <LivePreview url={project.url} image={project.image} title={project.title} />
        ) : (
          <div className="border-border bg-secondary relative aspect-[16/10] overflow-hidden rounded-3xl border border-dashed">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Página do projeto ${project.title}`}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover"
              />
            ) : (
              <span className="font-display text-secondary-foreground grid h-full place-items-center text-xl">
                Em breve
              </span>
            )}
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-primary flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
          <span className="font-display text-muted-foreground">
            {String(index).padStart(2, "0")}
          </span>
          <span aria-hidden className="bg-border h-px w-8" />
          {project.niche}
        </p>
        <h2 className="mt-3 text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight font-extrabold">
          {project.title}
        </h2>
        <p className="text-muted-foreground mt-3 text-lg">{project.summary}</p>

        {project.delivered.length > 0 && (
          <ul aria-label="O que foi entregue" className="mt-6 space-y-2.5">
            {project.delivered.map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="text-primary mt-0.5 size-5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        )}

        {project.stack.length > 0 && (
          <ul aria-label="Tecnologias" className="mt-6 flex flex-wrap gap-2">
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

        {project.url ? (
          <ButtonLink
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7"
            aria-label={`Ver projeto ${project.title} (abre em nova aba)`}
          >
            Abrir o site
          </ButtonLink>
        ) : (
          <p className="text-muted-foreground mt-6 text-base">Em construção.</p>
        )}
      </div>
    </article>
  );
}
