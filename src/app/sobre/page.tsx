import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { Eyebrow } from "@/components/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: `Quem está por trás do ${site.name} e como é trabalhar comigo.`,
};

const values = [
  {
    title: "Atendimento direto",
    description: "Você fala comigo do primeiro contato até o site no ar. Sem intermediário.",
  },
  {
    title: "Preço justo",
    description: "Pensado para quem está começando. Você sabe o valor antes de qualquer coisa.",
  },
  {
    title: "Feito para o celular",
    description: "É no celular que o seu cliente procura. O site nasce pensado para essa tela.",
  },
];

export default function SobrePage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24">
        <Eyebrow>Sobre</Eyebrow>
        <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-extrabold">
          Oi, eu sou o {site.founder}.
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <p className="font-display text-2xl leading-snug font-bold md:text-3xl">
            Criei o {site.name} para ajudar pequenos negócios a aparecerem na internet sem gastar o
            que não têm.
          </p>
          <p className="text-muted-foreground text-xl">
            Cada projeto é feito sob medida, com atendimento direto comigo, do primeiro contato até
            o site no ar. Sem robô no atendimento e sem letra miúda.
          </p>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="border-border bg-card rounded-3xl border p-7">
              <h2 className="text-2xl">{v.title}</h2>
              <p className="text-muted-foreground mt-2">{v.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBanner />
    </main>
  );
}
