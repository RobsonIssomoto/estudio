"use client";

import { Icon } from "./icons";

/** Alterna claro/escuro. O ícone certo aparece só via CSS (dark:), sem estado nem flash. */
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", dark ? "escuro" : "claro");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema claro e escuro"
      className="border-border hover:bg-muted grid size-10 place-items-center rounded-full border transition-colors"
    >
      <Icon name="moon" className="size-5 dark:hidden" />
      <Icon name="sun" className="hidden size-5 dark:block" />
    </button>
  );
}
