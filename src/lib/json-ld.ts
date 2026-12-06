import { site } from "@/config/site";

type Site = typeof site;

/** Telefone no formato internacional (E.164): "(11)97464-6579" vira "+5511974646579". */
export function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `+${digits.startsWith("55") && digits.length > 11 ? digits : `55${digits}`}`;
}

/**
 * Dados estruturados (schema.org) do estúdio como negócio local: ajudam o Google a mostrar
 * nome, cidade e contato. Renderizado no layout como <script type="application/ld+json">.
 */
export function businessJsonLd(s: Site = site) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: s.name,
    description: s.description,
    url: s.url,
    image: `${s.url}/opengraph-image.png`,
    telephone: toE164(s.whatsapp),
    email: s.email,
    address: {
      "@type": "PostalAddress",
      ...(s.address ? { streetAddress: s.address } : {}),
      addressLocality: s.locality,
      addressRegion: s.region,
      addressCountry: "BR",
    },
    areaServed: { "@type": "Country", name: "Brasil" },
  };
}

/** JSON seguro para <script>: troca "<" por < para evitar injeção de HTML. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
