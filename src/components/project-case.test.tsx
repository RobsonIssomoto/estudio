import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "@/content/projects";
import { ProjectCase } from "./project-case";

const base: Project = {
  slug: "padaria",
  title: "Padaria Pão Quente",
  niche: "Padaria",
  summary: "Cardápio e horários.",
  delivered: ["Cardápio online"],
  stack: [],
  date: "2027-01",
};

describe("ProjectCase", () => {
  it("mostra o link do projeto abrindo em nova aba e o que foi entregue", () => {
    render(<ProjectCase project={{ ...base, url: "https://exemplo.com" }} index={1} />);
    const link = screen.getByRole("link", { name: /ver projeto padaria pão quente/i });
    expect(link).toHaveAttribute("href", "https://exemplo.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("list", { name: "O que foi entregue" })).toHaveTextContent(
      "Cardápio online",
    );
  });

  it("com url, oferece a prévia ao vivo sem carregar o iframe de início", () => {
    render(<ProjectCase project={{ ...base, url: "https://exemplo.com" }} index={1} />);
    expect(screen.getByRole("button", { name: "Ver ao vivo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Celular" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("sem url, mostra o projeto como em construção e sem link", () => {
    render(<ProjectCase project={base} index={1} />);
    expect(screen.getByText("Em construção.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
