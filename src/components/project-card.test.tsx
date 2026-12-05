import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "@/content/projects";
import { ProjectCard } from "./project-card";

const base: Project = {
  slug: "padaria",
  title: "Padaria Pão Quente",
  niche: "Padaria",
  summary: "Cardápio e horários.",
  stack: [],
  date: "2027-01",
};

describe("ProjectCard", () => {
  it("mostra o link do projeto abrindo em nova aba", () => {
    render(<ProjectCard project={{ ...base, url: "https://exemplo.com" }} />);
    const link = screen.getByRole("link", { name: /ver projeto padaria pão quente/i });
    expect(link).toHaveAttribute("href", "https://exemplo.com");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("sem url, mostra o projeto como em construção e sem link", () => {
    render(<ProjectCard project={base} />);
    expect(screen.getByText("Em construção.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
