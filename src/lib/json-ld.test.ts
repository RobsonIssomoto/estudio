import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { businessJsonLd, serializeJsonLd, toE164 } from "./json-ld";

describe("toE164", () => {
  it("formata com o código do Brasil", () => {
    expect(toE164("(11) 97464-6579")).toBe("+5511974646579");
  });
  it("não duplica o 55 quando já existe", () => {
    expect(toE164("+55 11 97464-6579")).toBe("+5511974646579");
  });
});

describe("businessJsonLd", () => {
  it("descreve o estúdio como negócio local na cidade configurada", () => {
    const data = businessJsonLd();
    expect(data["@type"]).toBe("ProfessionalService");
    expect(data.name).toBe(site.name);
    expect(data.address.addressLocality).toBe(site.locality);
    expect(data.address).not.toHaveProperty("streetAddress");
  });
  it("inclui a rua quando o endereço está preenchido", () => {
    const data = businessJsonLd({ ...site, address: "Rua A, 1" } as unknown as typeof site);
    expect(data.address).toHaveProperty("streetAddress", "Rua A, 1");
  });
});

describe("serializeJsonLd", () => {
  it("escapa < para não fechar a tag script", () => {
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("<");
  });
});
