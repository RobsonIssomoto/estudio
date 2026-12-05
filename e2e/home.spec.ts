import { expect, test } from "@playwright/test";

test("a página inicial carrega e mostra o título principal", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
