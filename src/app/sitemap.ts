import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { products } from "@/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/produtos", "/solucoes", "/sobre", "/sobre/transparencia", "/contato", ...products.map((p) => `/produtos/${p.slug}`)];
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
