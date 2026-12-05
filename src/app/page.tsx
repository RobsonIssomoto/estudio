import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { PhoneSlider } from "@/components/phone-slider";
import { Eyebrow, Section } from "@/components/section";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site } from "@/config/site";
import { benefits, faq, highlights, services, steps } from "@/content/services";
import { showcases } from "@/content/showcase";
import { whatsappLink } from "@/lib/whatsapp";

const whatsapp = whatsappLink(site.whatsapp, site.whatsappMessage);
const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <main>
      {/* Topo: texto + um iPhone com exemplos passando. */}
      <section aria-labelledby="titulo" className="relative overflow-hidden">
        <div
          aria-hidden
          className="bg-primary/20 pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-16 pb-20 md:grid-cols-[1.2fr_1fr] md:pt-24">
          <div>
            <Eyebrow>Sites para pequenos negócios</Eyebrow>
            <h1
              id="titulo"
              className="text-[clamp(2.75rem,6.5vw,5rem)] leading-[1] font-extrabold tracking-tight"
            >
              Seu negócio merece uma <span className="text-primary">vitrine</span> na internet.
            </h1>
            <p className="text-muted-foreground mt-6 max-w-[46ch] text-xl">
              {site.description} Com preço de quem está começando junto com você.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink variant="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Conversar no WhatsApp
              </ButtonLink>
              <ButtonLink variant="secondary" href="/projetos">
                Ver projetos
              </ButtonLink>
            </div>
          </div>
          <PhoneSlider showcases={showcases} />
        </div>
      </section>

      <Marquee items={benefits} label="O que todo site inclui" />

      <Section
        id="servicos"
        eyebrow="Serviços"
        title="O que dá para fazer pelo seu negócio"
        intro="Do jeito mais simples ao mais completo. Você começa pelo que precisa hoje."
      >
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.title}
              className="border-border bg-card hover:border-primary rounded-3xl border p-7 transition-colors"
            >
              <span className="bg-secondary text-secondary-foreground grid size-12 place-items-center rounded-2xl">
                <Icon name={service.icon} />
              </span>
              <h3 className="mt-5 text-2xl">{service.title}</h3>
              <p className="text-muted-foreground mt-2">{service.description}</p>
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

      <Section id="como-funciona" eyebrow="Processo" title="Como funciona">
        <div className="mt-12 grid items-start gap-12 md:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:sticky md:top-24 md:aspect-[4/5]">
            <Image
              src="/images/dono-no-balcao.webp"
              alt="Dono de café atrás do balcão, com o cardápio na parede"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[60%_center]"
            />
          </div>
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={step.title} className="border-border bg-card rounded-3xl border p-7">
                <span className="font-display text-primary text-sm font-bold tracking-widest">
                  PASSO {pad(i + 1)}
                </span>
                <h3 className="mt-2 text-2xl">{step.title}</h3>
                <p className="text-muted-foreground mt-2">{step.description}</p>
              </li>
            ))}
            <li className="pt-2">
              <ButtonLink
                variant="primary"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Começar pelo passo 1
              </ButtonLink>
            </li>
          </ol>
        </div>
      </Section>

      <Section id="duvidas" eyebrow="Dúvidas" title="Perguntas frequentes" tone="muted">
        <div className="mt-12 space-y-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group border-border bg-background open:border-primary rounded-2xl border px-6 py-5"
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

      <div className="pt-20 md:pt-28">
        <CtaBanner />
      </div>
    </main>
  );
}
