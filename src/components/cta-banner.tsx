import { site } from "@/config/site";

/** Chamada final, repetida no fim de cada página. O WhatsApp fica no botão flutuante. */
export function CtaBanner() {
  return (
    <section aria-labelledby="contato-titulo" id="contato" className="px-6 pb-20 md:pb-28">
      <div className="bg-primary text-primary-foreground relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-8 py-14 md:px-14 md:py-20">
        <div
          aria-hidden
          className="bg-cta/40 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
        />
        <h2
          id="contato-titulo"
          className="relative max-w-[16ch] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-extrabold"
        >
          Vamos colocar o seu negócio na internet?
        </h2>
        <p className="relative mt-5 max-w-[46ch] text-xl opacity-90">
          Chama a gente no WhatsApp, pelo botão verde no canto da tela, e conta o que você precisa.
          A conversa não tem compromisso.
        </p>
        <p className="relative mt-8 text-lg">
          Prefere e-mail?{" "}
          <a href={`mailto:${site.email}`} className="font-bold underline">
            Mande uma mensagem
          </a>
        </p>
      </div>
    </section>
  );
}
