import localFont from "next/font/local";

/** Vazir, in its current release (Vazirmatn). One variable file carries every weight on the site. */
export const vazir = localFont({
  src: "./fonts/vazirmatn.woff2",
  weight: "300 900",
  variable: "--font-vazir",
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
});
