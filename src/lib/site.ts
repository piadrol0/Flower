export const site = {
  name: "لوتو فلاور",
  latin: "Loto Flower",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "لوتو فلاور، گل‌فروشی آنلاین",
  description: "دسته‌گل، گلدان و گل‌آرایی مراسم با گل تازه. دسته‌گل آماده انتخاب کنید یا ترکیب دلخواهتان را بسازید.",
} as const;

/** The shop's own page, and the only way to reach it that we know of. Add a phone number or an address here once the shop gives them. */
export const instagram = { handle: "loto_flowerrr", href: "https://www.instagram.com/loto_flowerrr" } as const;

export const nav = [
  { href: "/", label: "خانه" },
  { href: "/gallery", label: "گالری" },
  { href: "/shop", label: "محصولات" },
  { href: "/about", label: "درباره‌ی ما" },
  { href: "/about#contact", label: "تماس با ما" },
] as const;

/** Pages that are reached from the home page, the shop's menu and the footer. */
export const more = [
  { href: "/builder", label: "ساخت دسته‌گل" },
  { href: "/events", label: "گل‌آرایی مراسم" },
  { href: "/care", label: "نگهداری از گل" },
] as const;

export const maker = { name: "Ravand", href: "https://ravand.dev" } as const;
