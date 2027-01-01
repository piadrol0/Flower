import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { ProductCard } from "@/components/product-card";
import { Buy, BuyBar, Price, SizeChoice } from "@/components/shop/buy";
import { Gallery } from "@/components/shop/gallery";
import { Seen } from "@/components/shop/seen";
import { Crumbs } from "@/components/ui/crumbs";
import { Fold } from "@/components/ui/fold";
import { everyProduct, inShop, KINDS, photos, product, related, SIZES, sizeIds, type Product } from "@/data/products";
import { list } from "@/lib/fa";
import { image } from "@/lib/images";
import { site } from "@/lib/site";

export const dynamicParams = false;
/* A product that is out of the list for now still opens from an old link or an earlier order. */
export const generateStaticParams = () => everyProduct.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = product((await params).slug);
  if (!p) return {};
  const pic = image(photos(p.slug)[0]);
  return { title: `${p.name}، ${p.kindOf}`, description: p.story, robots: inShop(p.slug) ? undefined : { index: false }, openGraph: { images: [{ url: pic.src, width: pic.width, height: pic.height, alt: pic.alt }] } };
}

export default async function ProductPage({ params }: Props) {
  const p = product((await params).slug);
  if (!p) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name}، ${p.kindOf}`,
    description: p.story,
    image: photos(p.slug).map((n) => new URL(image(n).src, site.url).href),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IRR",
      // Prices are shown in toman. Schema.org only knows the rial, which is a tenth of it.
      lowPrice: Math.min(...sizeIds.map((s) => p.prices[s])) * 10,
      highPrice: Math.max(...sizeIds.map((s) => p.prices[s])) * 10,
      offerCount: sizeIds.length,
    },
  };

  return (
    <SizeChoice key={p.slug} product={p}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Seen slug={p.slug} />
      <div className="shell">
        <Crumbs
          path={[
            { href: "/shop", label: "محصولات" },
            { href: `/shop?kind=${p.kind}`, label: KINDS[p.kind] },
          ]}
          here={p.name}
        />
        <div className="product">
          <Gallery slug={p.slug} name={p.name} />
          <div className="min-w-0">
            <h1>{p.name}</h1>
            <p className="text-soft">{p.kindOf}</p>
            <Price />
            <p>{p.story}</p>
            {p.cats && <p className="warn mt-4">لیلیوم برای گربه سمی است. اگر گیرنده در خانه گربه دارد، گل دیگری انتخاب کنید.</p>}
            <Buy />
            <div className="folds mt-8">
              <Fold title={p.kind === "hand" ? "در این دسته" : "در این گلدان"} open>
                {p.parts ? (
                  <ul className="parts">
                    {p.contents.map((c, i) => (
                      <li key={c}>
                        <Photo name={p.parts![i]} alt="" sizes="56px" />
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{list(p.contents)}</p>
                )}
              </Fold>
              <Fold title="اندازه و مشخصات" open>
                <dl className="facts">
                  <dt>ارتفاع و پهنا</dt>
                  <dd>{bySize(p.measures)}</dd>
                  <dt>تعداد شاخه</dt>
                  <dd>{bySize(p.stemCounts)}</dd>
                  <dt>فصل</dt>
                  <dd>{p.season}</dd>
                  <dt>ماندگاری</dt>
                  <dd>{p.lasts}</dd>
                </dl>
              </Fold>
              <Fold title="نگهداری">
                <p>{p.care}</p>
                <Link href="/care" className="underlined mt-1 inline-block py-2 text-label">
                  راهنمای نگهداری از گل
                </Link>
              </Fold>
              <Fold title="ارسال و جایگزینی">
                <p>{`${p.kind === "hand" ? "بدون گلدان ارسال می‌شود و ته ساقه‌ها تا رسیدن به گیرنده در آب می‌ماند." : "همراه همین ظرف ارسال می‌شود و آماده‌ی گذاشتن روی میز است."} اگر گلی پیدا نشود، پیش از هر کاری با شما هماهنگ می‌کنیم و گلی نزدیک به همان رنگ و شکل پیشنهاد می‌دهیم.`}</p>
              </Fold>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="related" className="section shell">
        <h2 id="related" className="mb-6">
          شاید این‌ها را هم دوست داشته باشید
        </h2>
        <ul className="cards cards-four cards-row">
          {related(p, 4).map((o) => (
            <li key={o.slug}>
              <ProductCard product={o} sizes="(min-width: 1344px) 302px, (min-width: 1000px) 23vw, (min-width: 600px) 48vw, 200px" />
            </li>
          ))}
        </ul>
      </section>
      <BuyBar />
    </SizeChoice>
  );
}

/** What only the shop can say about each size. Until it does, the place is marked. */
const bySize = (facts: Product["measures"]) => (facts ? sizeIds.map((s) => `${SIZES[s].label} ${facts[s]}`).join("، ") : <span className="missing text-soft">فروشگاه وارد می‌کند</span>);
