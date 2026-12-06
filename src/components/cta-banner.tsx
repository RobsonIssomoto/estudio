import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "./button-link";
import { WhatsAppIcon } from "./whatsapp-icon";

/** Chamada final, repetida no fim de cada página. */
export function CtaBanner() {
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
          <ButtonLink
            variant="light"
            href={whatsappLink(site.whatsapp, site.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="text-whatsapp size-5" />
            Conversar no WhatsApp
          </ButtonLink>
          <a href={`mailto:${site.email}`} className="font-bold underline">
            ou mande um e-mail
          </a>
        </div>
      </div>
    </section>
  );
}
