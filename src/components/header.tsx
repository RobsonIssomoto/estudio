"use client";

import { useState } from "react";
import { site } from "@/config/site";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Principal" className="flex items-center justify-between py-5">
      <a
        href="#inicio"
        className="font-display text-primary-foreground text-2xl font-extrabold no-underline"
      >
        {site.name}
      </a>

      <button
        type="button"
        className="text-primary-foreground rounded-full border-2 border-current px-4 py-2 text-base font-bold md:hidden"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Fechar" : "Menu"}
      </button>

      <ul
        id="menu-principal"
        className={`${open ? "flex" : "hidden"} bg-primary absolute inset-x-0 top-20 z-10 flex-col gap-1 px-6 pb-6 md:static md:flex md:flex-row md:gap-7 md:p-0`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-muted block py-2 no-underline hover:underline md:py-0"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
