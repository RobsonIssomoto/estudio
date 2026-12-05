import type { ReactNode } from "react";

const tones = {
  default: "bg-background",
  muted: "bg-muted",
} as const;

type SectionProps = {
  id: string;
  title: ReactNode;
  /** Rótulo pequeno acima do título, ex.: "Serviços". */
  eyebrow?: string;
  intro?: string;
  tone?: keyof typeof tones;
  children: ReactNode;
};

export function Section({ id, title, eyebrow, intro, tone = "default", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`py-20 md:py-28 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-6">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2
          id={`${id}-titulo`}
          className="max-w-[20ch] text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-extrabold"
        >
          {title}
        </h2>
        {intro && <p className="text-muted-foreground mt-4 max-w-[56ch] text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-primary mb-4 flex items-center gap-2 text-sm font-bold tracking-widest uppercase">
      <span aria-hidden className="bg-cta size-1.5 rounded-full" />
      {children}
    </p>
  );
}
