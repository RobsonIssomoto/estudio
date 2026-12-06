import { PageTransition } from "@/components/page-transition";
import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { Eyebrow } from "@/components/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: `O ${site.name} é uma empresa de desenvolvimento de sites, aplicações e sistemas de ${site.city}, com atendimento remoto para todo o Brasil.`,
};

const offer = [
  {
    title: "Sites e páginas",
    description:
      "A vitrine do seu negócio na internet: serviços, fotos, horários, mapa e WhatsApp.",
  },
  {
    title: "Aplicações web",
    description: "Cardápios, catálogos e agendamentos que o seu cliente usa direto do celular.",
  },
  {
    title: "Sistemas sob medida",
    description: "Controle de clientes, pedidos e o que mais o dia a dia do seu negócio pedir.",
  },
];

const values = [
  {
    title: "Atendimento próximo",
    description: "Você fala direto com quem desenvolve, do primeiro contato até o site no ar.",
  },
  {
    title: "Preço justo",
    description: "Soluções pensadas para o tamanho do seu negócio, sem pagar pelo que não precisa.",
  },
  {
    title: "Feito para o celular",
    description: "É no celular que o seu cliente procura. Tudo nasce pensado para essa tela.",
  },
];

export default function SobrePage() {
  return (
    <PageTransition>
      <main>
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24">
          <Eyebrow>Sobre</Eyebrow>
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-extrabold">
            Somos o {site.name}.
          </h1>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <p className="font-display text-2xl leading-snug font-bold md:text-3xl">
              Uma empresa de desenvolvimento de sites, aplicações e sistemas que nasceu para colocar
              o seu negócio na internet.
            </p>
            <div className="text-muted-foreground space-y-4 text-xl">
              <p>
                Estamos em {site.city}, mas atendemos de forma remota negócios de qualquer lugar do
                Brasil. Tudo acontece pelo WhatsApp e por videochamada, sem você sair do seu
                estabelecimento.
              </p>
              <p>
                Cada projeto é feito sob medida: entendemos como o seu negócio funciona e entregamos
                só o que faz diferença para ele.
              </p>
            </div>
          </div>

          <div className="relative mt-14 aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[21/9]">
            <Image
              src="/images/sobre-conversa.webp"
              alt="Pessoas conversando em volta de um notebook numa mesa de trabalho"
              fill
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover"
            />
          </div>

          <h2 className="mt-20 text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold">O que fazemos</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {offer.map((item) => (
              <li key={item.title} className="border-border border-t-2 pt-6">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="text-muted-foreground mt-2">{item.description}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold">
            Como trabalhamos
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((item) => (
              <li key={item.title} className="border-border border-t-2 pt-6">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="text-muted-foreground mt-2">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <CtaBanner />
      </main>
    </PageTransition>
  );
}
