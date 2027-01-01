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
| `/` | Nine sections: lily hero, picks, petals up close with a short film, single stems, occasions, the workshop, gift cards, events, footer |
| `/shop` | 24 bouquets and vases, filtered by a sentence you complete (occasion, colour, price, delivery day) |
| `/gallery` | Photos by kind, each one leading to the bouquet, flower or service in it |
| `/shop/[slug]` | Photos, sizes, card note, gifts, care |
| `/builder` | A bouquet of your own from 12 flowers, with a live price |
| `/events` | Event types, a cost estimate and a request summary |
| `/care` | What to do from the first minute, and the habits of each flower |
| `/about`, `/credits`, `/favourites`, `/checkout`, `/order` | |

## Where things are

- `src/data`: products, flowers, occasions, gifts, events, care, and the link to every photo's source
- `src/lib/site.ts`: name, menu, Instagram
- `src/lib`: cart, favourites, search, delivery times, Persian digits and dates
- `src/components/reactbits`: the two React Bits components in use
- `src/app/globals.css`: colours, type scale and shared styles
- `public/images`: photos. `src/lib/images.json` holds the size and description of each

## Design decisions

- **Light comes first.** Warm ivory, cream, beige and dusty blush carry the pages. Burgundy is the accent, and only the workshop
  section and the footer are dark.
- **The flowers do the work.** Cut-out and close-up photographs sit in a few soft shapes (`components/shapes.tsx`). No flower is
  animated and nothing moves with the scroll.
- **Motion only answers an action.** A total rolls to its new value (Counter), the basket fades at its edge (GradualBlur), and a
  product photo carries over from the shop to its page (the browser's own View Transitions). With reduced motion on, they stop.
- **No animation library** is installed.
- **Vazirmatn** is the only typeface, served from this site.

## Before it goes live for Loto

Replace the sample products, prices, photos and texts with Loto's own, add the address, phone and hours, and connect payment
and orders in `src/components/checkout/checkout.tsx`.

## Licences

- Photos: Pexels and Unsplash licences, all sources on `/credits`
- Vazirmatn: SIL Open Font License
- React Bits: MIT with the Commons Clause
