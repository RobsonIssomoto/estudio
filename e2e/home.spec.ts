import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("mostra o título principal e as seções", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Seu negócio merece uma vitrine na internet.",
  );
  for (const name of ["O que dá para fazer pelo seu negócio", "Como funciona", "Projetos"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
});

test("os botões de contato levam ao WhatsApp", async ({ page }) => {
  const links = page.getByRole("link", { name: "Conversar no WhatsApp" });
  await expect(links.first()).toHaveAttribute("href", /^https:\/\/wa\.me\/55\d+\?text=/);
});

test("o menu leva até a seção de projetos", async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation").getByRole("link", { name: "Projetos" }).click();
  await expect(page).toHaveURL(/#projetos$/);
  await expect(page.getByRole("heading", { level: 2, name: "Projetos" })).toBeInViewport();
});

test("endereço inexistente mostra a página 404", async ({ page }) => {
  await page.goto("/nao-existe");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página não existe.");
});
