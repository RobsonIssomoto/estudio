import { ButtonLink } from "@/components/button-link";
import { Header } from "@/components/header";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { services, steps } from "@/content/services";
import { whatsappLink } from "@/lib/whatsapp";

const whatsapp = whatsappLink(site.whatsapp, site.whatsappMessage);

export default function Home() {
  return (
    <>
      <header id="inicio" className="awning bg-primary text-primary-foreground pb-18">
        <div className="mx-auto max-w-6xl px-6">
          <Header />
          <div className="pt-10 md:pt-14">
            <h1 className="max-w-[14ch] text-[clamp(2.75rem,7vw,4.75rem)] leading-[1.05] font-extrabold [font-stretch:88%]">
              Seu negócio merece uma vitrine na internet.
            </h1>
            <p className="text-secondary mt-6 max-w-[44ch] text-xl">
              {site.description} Com preço de quem está começando junto com você.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink variant="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Conversar no WhatsApp
              </ButtonLink>
              <ButtonLink variant="outline" href="#servicos">
                Ver serviços
              </ButtonLink>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Section id="servicos" title="O que dá para fazer pelo seu negócio">
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {services.map((service) => (
              <li key={service.title} className="border-primary border-t-2 pt-5 pb-7">
                <h3 className="text-2xl">{service.title}</h3>
                <p className="text-muted-foreground mt-1 max-w-[65ch]">{service.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="como-funciona" title="Como funciona" tone="muted">
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span
                  aria-hidden="true"
                  className="font-display text-primary text-6xl font-extrabold"
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-2xl">{step.title}</h3>
                <p className="mt-2">{step.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projetos" title="Projetos">
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>

        <Section id="sobre" title="Sobre">
          <div className="mt-6 max-w-[65ch] space-y-4">
            <p>
              Oi, eu sou o {site.founder}. Criei o {site.name} para ajudar pequenos negócios a
              aparecerem na internet sem gastar o que não têm.
            </p>
            <p>
              Cada projeto é feito sob medida, com atendimento direto comigo, do primeiro contato
              até o site no ar.
            </p>
          </div>
        </Section>

        <Section id="contato" title="Vamos colocar o seu negócio na internet?" tone="dark">
          <p className="text-secondary mt-4 max-w-[65ch]">
            Me chama no WhatsApp e conta o que você precisa. A conversa não tem compromisso.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink variant="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Conversar no WhatsApp
            </ButtonLink>
            <a href={`mailto:${site.email}`} className="text-secondary underline">
              ou mande um e-mail para {site.email}
            </a>
          </div>
        </Section>
      </main>

      <footer className="bg-foreground text-secondary border-t border-white/10 py-8">
        <div className="mx-auto max-w-6xl px-6 text-base">© {site.name}. Feito com Next.js.</div>
      </footer>

      <WhatsAppFloat />
    </>
  );
}
