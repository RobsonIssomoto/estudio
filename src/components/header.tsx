"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="border-border bg-background/80 sticky top-0 z-30 border-b backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <Link href="/" className="font-display text-2xl font-extrabold no-underline">
          {site.name}
          <span className="text-cta">.</span>
        </Link>

        <ul
          id="menu-principal"
          className={`${open ? "flex" : "hidden"} border-border bg-background absolute inset-x-0 top-16 flex-col gap-1 border-b px-6 pb-6 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground block py-2 text-base no-underline md:py-0"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={whatsappLink(site.whatsapp, site.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground hover:bg-primary-hover hidden rounded-full px-5 py-2.5 text-base leading-none font-bold no-underline transition-colors sm:inline-flex"
          >
            Fale conosco
          </a>
          <button
            type="button"
            className="border-border rounded-full border px-4 py-2 text-base font-bold md:hidden"
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </nav>
    </header>
  );
}
