import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { more, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/gallery", "/shop", "/about", ...more.map((n) => n.href), "/credits", ...products.map((p) => `/shop/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
