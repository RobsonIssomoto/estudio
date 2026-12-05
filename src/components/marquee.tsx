import { Icon } from "./icons";

/** Faixa que rola sem parar (para com prefers-reduced-motion). */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 px-7">
          <Icon name="check" className="text-cta size-5" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label={label}
      className="border-border bg-card font-display overflow-hidden border-y py-5 text-xl font-bold md:text-2xl"
    >
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
