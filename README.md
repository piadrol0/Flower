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
| `/` | Hero with five occasions, four suggestions, the bouquet builder, a short story |
| `/shop` | 24 bouquets and vases. Filters for occasion, colour, price and kind stay beside the list, or in a sheet on a phone. The address keeps them, and `?q=` holds a search |
| `/shop/[slug]` | Photos, size, delivery day and hour, and the buy button in one place. On a phone the buy bar stays in view |
| `/builder` | A bouquet that grows as you add flowers, then paper, then a card. `?stem=tulip` starts with that flower |
| `/checkout`, `/order` | One page with the total always in view, then the summary. No account is needed |
| `/login`, `/account` | Orders, addresses, favourites and details |
| `/events` | Event types, a cost estimate and a request summary |
| `/gallery`, `/care`, `/about`, `/contact`, `/favourites`, `/credits` | |

The account, basket and favourites live in the visitor's browser. There is no server behind them: signing in takes any
five-digit code, sends no message, and the page says so.

## Where things are

- `src/data`: products, flowers, occasions, gifts, events, care, the sample account, and the link to every photo's source
- `src/lib/site.ts`: name, menus, Instagram
- `src/lib`: basket, account, orders, favourites, search, filters, delivery times, Persian digits and dates
- `src/components/ui`: icon, logo, field, sheet, fold, steps, breadcrumb and message, used by every page
- `src/app/globals.css`: colours, type scale, spacing and shared styles
- `public/images`: photos. `src/lib/images.json` holds the size and description of each

## Design system

- **Type.** Vazirmatn only, served from this site, in seven sizes: `text-hero`, `text-title`, `text-section`, `text-item`,
  `text-body`, `text-small`, `text-mini`.
- **Colour.** Ivory page, blush behind flowers, burgundy for headings, buttons and the footer.
- **Shape.** Three corners (`rounded-thumb`, `rounded-photo`, `rounded-panel`), thin lines in place of boxes, and a shadow only
  on what floats above the page.
- **Choices.** Size, day, hour, area and paper are the same control (`.opt`), so a visitor learns it once.
- **Photos.** Every product stands on the same warm backdrop. Flowers are never animated.
- **Motion** only answers an action, and stops when the visitor asks for reduced motion. No animation library is installed.

## Before it goes live for Loto

- Replace the sample products, prices, photos and texts with Loto's own.
- Add the address, phone and hours to `src/app/contact/page.tsx`. It shows only Instagram until they are known.
- Connect payment and orders in `src/components/checkout/checkout.tsx`, and a real sign-in in `src/lib/account.ts`.

## Licences

- Photos: Pexels and Unsplash licences, all sources on `/credits`
- Vazirmatn: SIL Open Font License
