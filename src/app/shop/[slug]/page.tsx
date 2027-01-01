import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { Buy } from "@/components/shop/buy";
import { Gallery } from "@/components/shop/gallery";
import { Seen, SeenRow } from "@/components/shop/seen-row";
import { Shapes } from "@/components/shapes";
import { KINDS, photos, product, products, related, sizeIds } from "@/data/products";
import { list } from "@/lib/fa";
import { image } from "@/lib/images";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = product((await params).slug);
  if (!p) return {};
  const pic = image(photos(p.slug)[0]);
  return { title: `${p.name}، ${p.kindOf}`, description: p.story, openGraph: { images: [{ url: pic.src, width: pic.width, height: pic.height, alt: pic.alt }] } };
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Seen slug={p.slug} />
      <div className="product">
        <Shapes box="0 0 1440 1000" paths={["M-40 120C160 40 420 60 640 170C820 262 800 560 690 700C560 860 220 900 -40 800Z"]} hold="xMinYMin" />
        <div className="shell">
          <nav aria-label="مسیر" className="flex flex-wrap items-center gap-x-3 text-[0.98rem] text-soft">
            <Link href="/shop" className="py-1 transition-colors hover:text-wine">
              محصولات
            </Link>
            <ChevronLeft className="size-3.5" aria-hidden />
            <Link href={`/shop?kind=${p.kind}`} className="py-1 transition-colors hover:text-wine">
              {KINDS[p.kind]}
            </Link>
            <ChevronLeft className="size-3.5" aria-hidden />
            <span aria-current="page">{p.name}</span>
          </nav>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] items-start gap-x-18 gap-y-5 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
            <div className="lg:order-last">
              <Gallery slug={p.slug} name={p.name} />
            </div>
            <div>
              <h1 className="text-[clamp(2.5rem,1.6rem+2.6vw,4.1rem)] leading-[1.35]">{p.name}</h1>
              <p className="text-[1.2rem] text-[#5a4039]">{p.kindOf}</p>
              <p className="lede mt-4 max-w-[46ch]">{p.story}</p>
              {p.cats && <p className="mt-5 max-w-[52ch] rounded-thumb border border-rose/50 bg-blush/50 px-5 py-3">لیلیوم برای گربه سمی است. اگر گیرنده در خانه گربه دارد، گل دیگری انتخاب کنید.</p>}
              <div className="mt-6">
                <Buy product={p} />
              </div>
            </div>
          </div>

          <div className="room facts">
            <div>
              <h2 className="t-3">{p.kind === "hand" ? "در این دسته" : "در این گلدان"}</h2>
              <p className="mt-1 text-soft">{list(p.contents)}</p>
            </div>
            <div>
              <h2 className="t-3">ماندگاری و فصل</h2>
              <p className="mt-1 text-soft">{`${p.lasts}، با آب تازه و دور از آفتاب مستقیم`}</p>
              <p className="text-soft">{`فصل: ${p.season}`}</p>
            </div>
            <div>
              <h2 className="t-3">نگهداری</h2>
              <p className="mt-1 text-soft">{p.care}</p>
              <Link href="/care" className="link mt-1 inline-block">
                راهنمای نگهداری
              </Link>
            </div>
          </div>

          <section aria-labelledby="related" className="mt-14 lg:mt-20">
            <h2 id="related" className="t-2">
              شاید این‌ها را هم بپسندید
            </h2>
            <ul className="rail also mt-6 lg:mt-8">
              {related(p).map((o) => (
                <li key={o.slug}>
                  <ProductCard product={o} sizes="(min-width: 75rem) 24rem, (min-width: 48rem) 30vw, 62vw" />
                </li>
              ))}
            </ul>
          </section>
          <div className="mt-20">
            <SeenRow except={p.slug} />
          </div>
        </div>
      </div>
    </>
  );
}
