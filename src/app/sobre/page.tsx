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
        {/* Topo dividido: texto à esquerda, foto vertical à direita. */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 md:grid-cols-[1.2fr_1fr] md:gap-16 md:pt-24">
          <div>
            <Eyebrow>Sobre</Eyebrow>
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-extrabold">
              Somos o {site.name}.
            </h1>
            <p className="font-display mt-6 text-2xl leading-snug font-bold md:text-3xl">
              Uma empresa de desenvolvimento de sites, aplicações e sistemas que nasceu para colocar
              o seu negócio na internet.
            </p>
            <div className="text-muted-foreground mt-6 space-y-4 text-xl">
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[4/5]">
            <Image
              src="/images/sobre-conversa.webp"
              alt="Pessoas conversando em volta de um notebook numa mesa de trabalho"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* O que fazemos: linhas com o título à esquerda e a descrição à direita. */}
        <section aria-labelledby="fazemos-titulo" className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <h2 id="fazemos-titulo" className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold">
            O que fazemos
          </h2>
          <dl className="border-border mt-8 border-t">
            {offer.map((item) => (
              <div
                key={item.title}
                className="border-border grid gap-2 border-b py-7 md:grid-cols-[1fr_1.4fr] md:gap-12"
              >
                <dt className="font-display text-2xl font-bold md:text-3xl">{item.title}</dt>
                <dd className="text-muted-foreground text-lg md:text-xl">{item.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Como trabalhamos: três frases grandes numeradas, numa faixa de fundo. */}
        <section aria-labelledby="trabalhamos-titulo" className="bg-muted py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Eyebrow>Como trabalhamos</Eyebrow>
            <h2 id="trabalhamos-titulo" className="sr-only">
              Como trabalhamos
            </h2>
            <ol className="space-y-12 md:space-y-16">
              {values.map((item, i) => (
                <li key={item.title} className="grid gap-3 md:grid-cols-[6rem_1fr] md:gap-8">
                  <span className="font-display text-primary text-5xl leading-none font-extrabold md:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[clamp(1.75rem,4vw,3rem)] leading-tight font-extrabold">
                      {item.title}.
                    </p>
                    <p className="text-muted-foreground mt-2 max-w-[52ch] text-xl">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* O CtaBanner não tem respiro em cima; aqui ele vem logo depois da faixa de fundo. */}
        <div className="pt-20 md:pt-28">
          <CtaBanner />
        </div>
      </main>
    </PageTransition>
  );
}
