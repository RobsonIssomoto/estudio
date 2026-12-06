import { PageTransition } from "@/components/page-transition";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { Eyebrow, Section } from "@/components/section";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site } from "@/config/site";
import { benefits, comparison, faq, highlights, services, steps } from "@/content/services";
import { whatsappLink } from "@/lib/whatsapp";

const whatsapp = whatsappLink(site.whatsapp, site.whatsappMessage);
const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <PageTransition>
      <main>
        {/* Topo: foto em duotone (sombras azul-noite, luzes azul da marca) com o texto por cima. */}
        <section
          aria-labelledby="titulo"
          className="bg-duo-dark text-hero-foreground relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden md:min-h-[44rem]"
        >
          <div aria-hidden className="absolute inset-0 -z-10">
            <Image
              src="/images/hero-notebook-celular.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[70%_center] contrast-125 grayscale"
            />
            {/* Multiplicar tinge as luzes de azul; clarear levanta o preto para azul-noite. */}
            <div className="bg-duo-light absolute inset-0 mix-blend-multiply" />
            <div className="bg-duo-dark absolute inset-0 mix-blend-lighten" />
            {/* Degradê para o texto ler bem: de baixo no celular, da esquerda no desktop. */}
            <div className="from-duo-dark via-duo-dark/70 md:via-duo-dark/60 absolute inset-0 bg-gradient-to-t to-transparent md:bg-gradient-to-r" />
          </div>

          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <p className="text-hero-accent mb-5 flex items-center gap-2 text-sm font-bold tracking-widest uppercase">
              <span aria-hidden className="bg-cta size-1.5 rounded-full" />
              Sites, apps e sistemas
            </p>
            <h1
              id="titulo"
              className="max-w-[13ch] text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] font-extrabold tracking-tight"
            >
              Seu negócio merece uma <span className="text-hero-accent">vitrine</span> na internet.
            </h1>
            <p className="mt-6 max-w-[44ch] text-xl opacity-85">
              O que você faz, seus horários, onde fica e um botão direto para o seu WhatsApp. Com
              preço de quem está começando junto com você.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink variant="light" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="text-whatsapp size-5" />
                Conversar no WhatsApp
              </ButtonLink>
              <ButtonLink variant="outline" href="/projetos">
                Ver projetos
              </ButtonLink>
            </div>
          </div>
        </section>

        <Marquee items={benefits} label="O que todo site inclui" />

        <Section
          id="servicos"
          eyebrow="Serviços"
          title="O que dá para fazer pelo seu negócio"
          intro="Do jeito mais simples ao mais completo. Você começa pelo que precisa hoje."
        >
          {/* Lista com divisores (sem cards): ícone ao lado do texto, em duas colunas. */}
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.title} className="border-border flex gap-5 border-t pt-7">
                <span className="bg-secondary text-secondary-foreground grid size-12 shrink-0 place-items-center rounded-2xl">
                  <Icon name={service.icon} />
                </span>
                <div>
                  <h3 className="text-2xl">{service.title}</h3>
                  <p className="text-muted-foreground mt-2">{service.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Foto + números: por que ter um site. */}
        <section aria-labelledby="porque-titulo" className="bg-muted py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/cliente-no-celular.webp"
                alt="Mulher sorrindo enquanto usa o celular numa mesa de madeira"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <Eyebrow>Por que ter um site</Eyebrow>
              <h2
                id="porque-titulo"
                className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-extrabold"
              >
                Seu cliente procura no celular. Ele precisa te achar.
              </h2>
              <p className="text-muted-foreground mt-4 text-xl">
                Antes de visitar, ligar ou pedir, as pessoas pesquisam. Um site mostra que o seu
                negócio existe, é confiável e está a um toque do WhatsApp.
              </p>
              <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                {highlights.map((h) => (
                  <div key={h.value} className="border-border border-t pt-4">
                    <dt className="font-display text-primary text-3xl font-extrabold">{h.value}</dt>
                    <dd className="text-muted-foreground mt-1 text-base">{h.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Section
          id="instagram-ou-site"
          eyebrow="Comparativo"
          title="Instagram ou site?"
          intro="O Instagram é ótimo para mostrar o dia a dia. Mas tem coisas que só um site faz pelo seu negócio."
        >
          <table className="mt-12 w-full text-left">
            <caption className="sr-only">O que o Instagram e um site oferecem</caption>
            <thead>
              <tr className="text-muted-foreground text-xs font-bold tracking-wider uppercase sm:text-sm sm:tracking-widest">
                <th scope="col" className="pb-4 font-bold">
                  <span className="sr-only">Recurso</span>
                </th>
                <th scope="col" className="w-24 px-2 pb-4 text-center font-bold md:w-40">
                  Instagram
                </th>
                <th
                  scope="col"
                  className="text-primary w-24 px-2 pb-4 text-center font-bold md:w-40"
                >
                  Site
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.item} className="border-border border-t">
                  <th scope="row" className="py-5 pr-2 text-lg font-normal md:text-xl">
                    {row.item}
                  </th>
                  {[row.instagram, row.site].map((yes, i) => (
                    <td key={i} className="px-2 py-5 text-center">
                      <Icon
                        name={yes ? "check" : "x"}
                        className={`mx-auto size-6 ${yes ? "text-primary" : "text-muted-foreground"}`}
                      />
                      <span className="sr-only">{yes ? "Sim" : "Não"}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-border text-muted-foreground border-t pt-6 text-xl">
            Um não substitui o outro: o site é a base, e o Instagram leva gente até ele.
          </p>
        </Section>

        <Section id="como-funciona" eyebrow="Processo" title="Como funciona" tone="muted">
          {/* Foto com a mesma altura da coluna dos passos (sem sticky, que desalinhava na rolagem). */}
          <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-auto">
              <Image
                src="/images/processo-esboco.webp"
                alt="Mão desenhando o esboço das telas de um site no papel"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <ol className="flex flex-col justify-between gap-8">
              {steps.map((step, i) => (
                <li key={step.title} className="border-border border-t pt-6">
                  <span className="font-display text-primary text-sm font-bold tracking-widest">
                    PASSO {pad(i + 1)}
                  </span>
                  <h3 className="mt-2 text-2xl">{step.title}</h3>
                  <p className="text-muted-foreground mt-2">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="duvidas" eyebrow="Dúvidas" title="Perguntas frequentes">
          <div className="mt-12 space-y-3">
            {faq.map((item) => (
              <details
                key={item.question}
                className="group border-border bg-card open:border-primary rounded-2xl border px-6 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold md:text-xl">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-primary text-2xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-muted-foreground mt-3 max-w-[64ch]">{item.answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <CtaBanner />
      </main>
    </PageTransition>
  );
}
