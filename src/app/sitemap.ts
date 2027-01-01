import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/builder", "/events", "/about", "/contact", "/care", "/gallery", "/credits"];
  return [...pages, ...products.map((p) => `/shop/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
