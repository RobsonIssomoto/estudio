import Link from "next/link";

/** Fim das páginas internas: leva à próxima página em vez de repetir a chamada de contato. */
export function NextPage({ href, label }: { href: string; label: string }) {
  return (
    <nav aria-label="Próxima página" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Link
        href={href}
        className="group border-border hover:text-primary flex items-center justify-between gap-6 border-y py-8 transition-colors md:py-10"
      >
        <span>
          <span className="text-muted-foreground block text-sm font-bold tracking-widest uppercase">
            Próxima página
          </span>
          <span className="mt-2 block text-[clamp(2rem,5vw,3.5rem)] leading-none font-extrabold">
            {label}
          </span>
        </span>
        <span
          aria-hidden
          className="text-[clamp(2rem,5vw,3.5rem)] leading-none transition-transform group-hover:translate-x-2"
        >
          →
        </span>
      </Link>
    </nav>
  );
}
