import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projetos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/sobre`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
