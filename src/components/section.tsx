import type { ReactNode } from "react";

const tones = {
  default: "bg-background",
  muted: "bg-muted",
  dark: "bg-foreground text-primary-foreground",
} as const;

type SectionProps = {
  id: string;
  title: string;
  tone?: keyof typeof tones;
  children: ReactNode;
};

export function Section({ id, title, tone = "default", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`py-16 md:py-24 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 id={`${id}-titulo`} className="text-[clamp(2rem,4vw,2.75rem)]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
