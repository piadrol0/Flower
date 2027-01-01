/* Names, pages and the ways to reach the shop. */

export const site = {
  name: "لوتو فلاور",
  latin: "Loto Flower",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "لوتو فلاور، گل‌فروشی آنلاین",
  description: "دسته‌گل، گلدان و گل‌آرایی مراسم با گل تازه. دسته‌گل آماده انتخاب کنید یا ترکیب دلخواهتان را بسازید.",
} as const;

/** For the shop to fill in. Whatever is empty is marked as missing in the footer and on the contact page. */
export const shop: { phone: string; address: string; hours: string } = { phone: "", address: "", hours: "" };

/** The shop's own page, and the only way to reach it that we know of. */
export const instagram = { handle: "loto_flowerrr", href: "https://www.instagram.com/loto_flowerrr" } as const;

/** The pages of the site, as the footer and the menu on a phone list them. */
export const shopPages = [
  { href: "/shop", label: "محصولات" },
  { href: "/builder", label: "ساخت دسته‌گل" },
  { href: "/events", label: "گل‌آرایی مراسم" },
  { href: "/favourites", label: "علاقه‌مندی‌ها" },
] as const;
export const guidePages = [
  { href: "/about", label: "درباره‌ی ما" },
  { href: "/contact", label: "تماس با ما" },
  { href: "/care", label: "نگهداری از گل" },
  { href: "/gallery", label: "گالری" },
] as const;

export const maker = { name: "Ravand", href: "https://ravand.dev" } as const;
