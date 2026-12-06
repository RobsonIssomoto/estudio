import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "./button-link";
import { WhatsAppIcon } from "./whatsapp-icon";

type CtaVariant = "banner" | "proximo";

/**
 * Chamada final de cada página. `banner`: faixa azul (home e sobre).
 * `proximo`: um "espaço vazio" tracejado, como o próximo projeto do portfólio.
 */
export function CtaBanner({ variant = "banner" }: { variant?: CtaVariant }) {
  const whatsapp = whatsappLink(site.whatsapp, site.whatsappMessage);
  const email = (
    <a href={`mailto:${site.email}`} className="font-bold underline">
      ou mande um e-mail
    </a>
  );

  if (variant === "proximo") {
    return (
      <section aria-labelledby="contato-titulo" id="contato" className="px-6 pb-20 md:pb-28">
        <div className="border-border mx-auto grid max-w-6xl items-center gap-8 rounded-3xl border-2 border-dashed p-8 md:grid-cols-[1.5fr_1fr] md:gap-14 md:p-12">
          <div
            aria-hidden
            className="border-border text-muted-foreground hidden aspect-[16/10] place-items-center rounded-2xl border-2 border-dashed md:grid"
          >
            <span className="font-display text-7xl leading-none font-extrabold opacity-40">+</span>
          </div>
          <div>
            <p className="text-primary text-sm font-bold tracking-widest uppercase">
              Próximo projeto
            </p>
            <h2
              id="contato-titulo"
              className="mt-3 text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight font-extrabold"
            >
              O próximo pode ser o seu negócio.
            </h2>
            <p className="text-muted-foreground mt-3 text-lg">
              Conta para a gente o que você precisa. A conversa é pelo WhatsApp e não tem
              compromisso.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                Conversar no WhatsApp
              </ButtonLink>
              {email}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="contato-titulo" id="contato" className="px-6 pb-20 md:pb-28">
      <div className="bg-primary text-primary-foreground relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-8 py-14 md:px-14 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/15 blur-3xl"
        />
        <h2
          id="contato-titulo"
          className="relative max-w-[16ch] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-extrabold"
        >
          Vamos colocar o seu negócio na internet?
        </h2>
        <p className="relative mt-5 max-w-[46ch] text-xl opacity-90">
          Conta para a gente o que você precisa. A conversa é pelo WhatsApp e não tem compromisso.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink variant="light" href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="text-whatsapp size-5" />
            Conversar no WhatsApp
          </ButtonLink>
          {email}
        </div>
      </div>
    </section>
  );
}
