import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("mostra o título principal e as seções", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Seu negócio merece uma vitrine na internet.",
  );
  for (const name of [
    "O que dá para fazer pelo seu negócio",
    "Instagram ou site?",
    "Como funciona",
    "Perguntas frequentes",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
});

test("os botões de contato levam ao WhatsApp", async ({ page }) => {
  const links = page.getByRole("link", { name: "Conversar no WhatsApp" });
  await expect(links.first()).toHaveAttribute("href", /^https:\/\/wa\.me\/55\d+\?text=/);
});

test("o menu leva até a página de projetos", async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page
    .getByRole("navigation", { name: "Principal" })
    .getByRole("link", { name: "Projetos" })
    .click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projetos");
});

test("o botão de tema alterna e lembra a escolha", async ({ page }) => {
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: "Alternar tema claro e escuro" });
  const wasDark = (await html.getAttribute("class"))?.includes("dark") ?? false;
  await toggle.click();
  await expect(html).toHaveClass(wasDark ? /^(?!.*\bdark\b)/ : /\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(wasDark ? /^(?!.*\bdark\b)/ : /\bdark\b/);
});

test("endereço inexistente mostra a página 404", async ({ page }) => {
  await page.goto("/nao-existe");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página não existe.");
});
