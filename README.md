# لوتو فلاور | Loto Flower

A Persian, right-to-left website for a flower shop, built by [Ravand](https://ravand.dev).

Loto is a real shop ([@loto_flowerrr](https://www.instagram.com/loto_flowerrr)). This is a proposal for its website, so the
products, prices, delivery times and texts are samples, and the photos are licensed stock photos rather than Loto's own work.
The site says so in the footer, on the about page and at checkout. No order is sent and no payment is taken.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production version and `npm run start` serves it. Node 20.9 or newer.
Set `NEXT_PUBLIC_SITE_URL` to the real address before you publish, so share links and the sitemap are right.

## Pages

| Path | What is there |
| --- | --- |
| `/` | One photo and one sentence, the occasions, three bouquets of the season, and a small bouquet builder that carries on in `/builder` |
| `/shop` | 13 bouquets and vases. Occasions as tabs, then colour, budget and kind, with several choices at once. On a phone they open in a sheet. The address keeps them, and `?q=` holds a search |
| `/shop/[slug]` | Photos, size, delivery day and hour, and the buy button in one place. On a tablet and a phone the buy bar stays in view |
| `/builder` | A bouquet that grows as you add flowers, then paper, then a card. `?stem=tulip` starts with that flower, `?stems=` with several |
| `/checkout`, `/order` | One page with the total always in view, then the summary. No account is needed |
| `/login`, `/account` | Orders, addresses, favourites and details |
| `/events` | Event types, a cost estimate and a request summary |
| `/gallery`, `/care`, `/about`, `/contact`, `/favourites`, `/credits` | |

The account, basket and favourites live in the visitor's browser. There is no server behind them: signing in takes any
five-digit code, sends no message, and the page says so.

## Where things are

- `src/data`: products, flowers, occasions, gifts, events, care, the sample account, and the link to every photo's source
- `src/lib/site.ts`: name, pages, Instagram, and the phone, address and hours that are still to be filled in
- `src/lib/delivery.ts`: when a bouquet can arrive. `DAYS_AHEAD` says how many days can be chosen, and the calendar follows it
- `src/lib`: basket, account, orders, favourites, search, filters, delivery times, Persian digits and dates
- `src/components/ui`: icon, logo, field, menu, sheet, fold, stepper, breadcrumb and message, used by every page
- `src/app/globals.css`: colours, type scale, spacing and shared styles
- `public/images`: photos. `src/lib/images.json` holds the size and description of each

## Products in the shop

`src/data/products.ts` holds 24 products. The 13 with a photo in daylight are shown. The other 11 only have dark photos, so they
are left out of every list, the search and the sitemap. Nothing about them is deleted, and their pages still open by link.

To bring one back: put its light photo in `public/images/shop`, describe it in `src/lib/images.json`, name its source in
`src/data/photo-sources.json`, and add its name to `IN_DAYLIGHT` in `src/data/products.ts`.

A card shows the smallest price. The budget filter matches any size, and the card then shows the size that fits.

## Design system

Everything below is set at the top of `src/app/globals.css`.

- **Type.** Vazirmatn only, served from this site, in seven sizes: `text-hero`, `text-title`, `text-section`, `text-item`,
  `text-body`, `text-label`, `text-note`. Nothing is smaller than 14 pixels.
- **Colour.** Ivory page, cream and blush surfaces, burgundy for headings, buttons and the footer.
- **Space.** Multiples of four. Sections stand `--gap` apart and the page edge is `--side`.
- **Shape.** Photos and fields have 8 pixel corners (`rounded-photo`), panels 16 (`rounded-panel`), and only what you press is a
  pill. Thin lines in place of boxes, and a shadow only on what floats above the page.
- **Choices.** Size, day, hour, area and paper are the same control (`.tile`), so a visitor learns it once.
- **Photos.** Whole photographs in natural light. Flowers are never animated.
- **Motion** only answers an action, and stops when the visitor asks for reduced motion. No animation library is installed.

## Before it goes live for Loto

- Replace the sample products, prices, photos and texts with Loto's own.
- Fill in the address, phone and hours in `shop` in `src/lib/site.ts`.
- Fill in `measures` and `stemCounts` for each product in `src/data/products.ts`.
  Until then the site marks all of these with «فروشگاه وارد می‌کند» and a dashed line.
- Connect payment and orders in `src/components/checkout/checkout.tsx`, and a real sign-in in `src/lib/account.ts`.

## Licences

- Photos: Pexels and Unsplash licences, all sources on `/credits`
- Vazirmatn: SIL Open Font License
