"use client";

import { Icon } from "./icons";

/**
 * Alterna claro/escuro. Ícone e etiqueta certos aparecem só via CSS (dark:), sem estado nem flash.
 * A etiqueta mostra a ação ("Ativar tema escuro") ao passar o mouse ou focar pelo teclado.
 */
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", dark ? "escuro" : "claro");
    } catch {}
  }

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={toggle}
        aria-label="Alternar tema claro e escuro"
        className="border-border hover:bg-muted grid size-10 place-items-center rounded-full border transition-colors"
      >
        <Icon name="moon" className="size-5 dark:hidden" />
        <Icon name="sun" className="hidden size-5 dark:block" />
      </button>
      <span
        aria-hidden="true"
        className="bg-foreground text-background pointer-events-none absolute top-full right-0 mt-2 rounded-lg px-3 py-1.5 text-sm font-bold whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-has-focus-visible:opacity-100"
      >
        <span className="dark:hidden">Ativar tema escuro</span>
        <span className="hidden dark:inline">Ativar tema claro</span>
      </span>
    </div>
  );
}
