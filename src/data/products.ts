import type { SEASONS } from "@/lib/fa";
import type { PictureName } from "@/lib/images";
import type { Occasion } from "./occasions";

/* What's in a bouquet and how long it lasts is written from what its photo shows. */

export const SIZES = {
  s: { label: "کوچک", note: "حدود دوسوم عکس" },
  m: { label: "متوسط", note: "مطابق عکس" },
  l: { label: "بزرگ", note: "حدود دو برابر عکس" },
} as const;
export type SizeId = keyof typeof SIZES;
export const sizeIds = Object.keys(SIZES) as SizeId[];

export const KINDS = { hand: "دسته‌گل", vase: "گلدان و سبد" } as const;
export type Kind = keyof typeof KINDS;
export const kindIds = Object.keys(KINDS) as Kind[];

export const COLORS = {
  white: { label: "سفید", swatch: "#fbf7ef" },
  pink: { label: "صورتی و گلبهی", swatch: "#dba9a2" },
  red: { label: "قرمز و زرشکی", swatch: "#8e1f33" },
  warm: { label: "هلویی و نارنجی", swatch: "#e3a26d" },
  mixed: { label: "رنگارنگ", swatch: "conic-gradient(#dba9a2, #8e1f33, #e3a26d, #fbf7ef, #8f9c7f, #dba9a2)" },
} as const;
export type Color = keyof typeof COLORS;
export const colorIds = Object.keys(COLORS) as Color[];

export type Product = {
  slug: string;
  name: string;
  /** What it is, in a few words, for the line under the name. */
  kindOf: string;
  story: string;
  for: readonly [Occasion, ...Occasion[]];
  contents: readonly string[];
  color: Color;
  kind: Kind;
  prices: Record<SizeId, number>;
  /** When the usual notes about size don't fit, as with a potted plant. */
  sizeNotes?: Record<SizeId, string>;
  season: string;
  lasts: string;
  care: string;
  /** Lilies are poisonous to cats, so the page says so. */
  cats?: true;
  /** The same flowers in a photo that's wider than tall, for the large card on the home page. */
  wide?: PictureName;
  /** A small photo of each thing in it, in the order of `contents`. */
  parts?: readonly PictureName[];
  /** For the shop to fill in. Until then the page marks both as missing. */
  measures?: Record<SizeId, string>;
  stemCounts?: Record<SizeId, string>;
};

/* Bouquets with a photograph in daylight, and how many photos each has. The shop shows these, in this order.
   The others are complete and only wait for a light photo: put it in public/images/shop, describe it in images.json,
   add a line here, and the bouquet is back in every list. Until then their pages still open for whoever has the link. */
const IN_DAYLIGHT: Readonly<Record<string, 1 | 2 | 3>> = {
  nasim: 3,
  shahrivar: 1,
  mehregan: 1,
  narenjestan: 3,
  zemestaneh: 1,
  baharkhab: 1,
  pegah: 1,
  parvaneh: 1,
  khatereh: 1,
  kharaman: 1,
  sepideh: 1,
  abrisham: 1,
  aram: 1,
};
export const inShop = (slug: string) => Object.hasOwn(IN_DAYLIGHT, slug);

/** The whole bouquet first. */
export const photos = (slug: string): readonly PictureName[] => {
  const folder = inShop(slug) ? "shop" : "studio";
  return [slug, `${slug}-2`, `${slug}-3`].slice(0, IN_DAYLIGHT[slug] ?? 3).map((name) => `${folder}/${name}` as PictureName);
};

/** Every bouquet there is, also the ones that wait for a photo. */
export const everyProduct: readonly Product[] = [
  {
    slug: "shahrivar",
    name: "شهریور",
    kindOf: "دسته‌گل کوکب و آلاله",
    story: "کوکب‌های درشت صورتی و مرجانی در کنار آلاله‌ی شرابی و سفید. پررنگ و شاد، برای روزهایی که باید جشن گرفت.",
    for: ["birthday", "congrats", "love"],
    contents: ["کوکب صورتی و مرجانی", "آلاله‌ی سفید، هلویی و شرابی", "ورونیکای سفید", "برگ سبز فصل"],
    color: "mixed",
    kind: "hand",
    prices: { s: 3_400_000, m: 5_100_000, l: 8_700_000 },
    season: "اواخر تابستان و پاییز",
    lasts: "۵ تا ۷ روز",
    care: "کوکب آب زیاد می‌خواهد. هر شب نگاهی به گلدان بیندازید و آبش را تازه نگه دارید.",
  },
  {
    slug: "nasim",
    name: "نسیم",
    kindOf: "رز کاپوچینو در گلدان شیشه‌ای",
    story: "رزهایی به رنگ شیرقهوه با شاخه‌های نازک اکالیپتوس. رنگی آرام که با بیشتر خانه‌ها جور درمی‌آید و چشم را خسته نمی‌کند.",
    for: ["thanks", "home", "birthday", "family", "congrats"],
    contents: ["رز کاپوچینو", "شاخه‌ی اکالیپتوس", "گلدان شیشه‌ای"],
    parts: ["part/cappuccino-rose", "part/eucalyptus", "part/glass-vase"],
    color: "warm",
    kind: "vase",
    prices: { s: 2_900_000, m: 4_400_000, l: 7_500_000 },
    season: "تمام سال",
    lasts: "۷ تا ۱۰ روز",
    care: "برگ‌هایی را که زیر آب می‌مانند بچینید. اکالیپتوس را بعد از رفتن گل‌ها می‌توانید خشک کنید.",
  },
  {
    slug: "mehregan",
    name: "مهرگان",
    kindOf: "دسته‌گل پاییزی با روبان مخمل",
    story: "رز کرم و داوودی زرشکی، میان شاخه‌هایی که آزاد از دسته بیرون آمده‌اند. ترکیبی گرم و طبیعی، انگار همین حالا از باغ چیده شده باشد.",
    for: ["thanks", "birthday", "love", "family", "congrats"],
    contents: ["رز کرم", "داوودی زرشکی و مسی", "میخک مینیاتوری", "شاخه‌ی نندینا", "علف‌های زینتی", "روبان مخمل قهوه‌ای"],
    color: "red",
    kind: "hand",
    prices: { s: 3_200_000, m: 4_800_000, l: 8_200_000 },
    season: "پاییز؛ در فصل‌های دیگر با گل‌های هم‌رنگ",
    lasts: "۷ تا ۱۰ روز",
    care: "ته ساقه‌ها را کج ببرید و هر دو روز آب گلدان را عوض کنید. شاخه‌های برگ‌دار بعد از خشک شدن هم زیبا می‌مانند.",
  },
  {
    slug: "narenjestan",
    name: "نارنجستان",
    kindOf: "رز باغی هلویی در گلدان سفالی",
    story: "رز باغی هلویی با ده‌ها گلبرگ فشرده، در گلدان سفالی سبز. وقتی کامل باز شود، عطرش اتاق را پر می‌کند.",
    for: ["family", "birthday", "thanks", "home", "care"],
    contents: ["رز باغی هلویی", "گلدان سفالی سبز"],
    color: "warm",
    kind: "vase",
    prices: { s: 4_500_000, m: 6_800_000, l: 11_500_000 },
    season: "بهار تا پاییز",
    lasts: "۵ تا ۷ روز",
    care: "گلبرگ‌های بیرونی که نرم شدند، آرام جدایشان کنید. گل از زیر آن‌ها تازه است.",
  },
  {
    slug: "parvaneh",
    name: "پروانه",
    kindOf: "شقایق ایسلندی در گلدان کهربایی",
    story: "شقایق سفید و زرد با ساقه‌های خمیده در گلدان شیشه‌ای کهربایی. سبک و سرزنده، برای روشن کردن یک گوشه‌ی خانه.",
    for: ["care", "home", "birthday", "family"],
    contents: ["شقایق ایسلندی سفید", "شقایق ایسلندی زرد", "گلدان شیشه‌ای کهربایی"],
    color: "warm",
    kind: "vase",
    prices: { s: 1_500_000, m: 2_200_000, l: 3_900_000 },
    season: "اواخر زمستان و بهار",
    lasts: "۴ تا ۶ روز",
    care: "ته ساقه را چند ثانیه در آب داغ بگیرید و بعد در آب خنک بگذارید تا بیشتر بماند.",
  },
  {
    slug: "pegah",
    name: "پگاه",
    kindOf: "دسته‌گل سفید و کرم با روبان هلویی",
    story: "لیلیوم سفید، رز کرم و برگ‌های سبز روشن، پیچیده در کنف و روبان ساتن. روشن و لطیف، مثل اولین نور صبح.",
    for: ["congrats", "thanks", "birthday", "care"],
    contents: ["لیلیوم سفید", "رز کرم", "داوودی توپی", "برگ سالال", "کنف", "روبان ساتن هلویی"],
    color: "white",
    kind: "hand",
    prices: { s: 2_900_000, m: 4_300_000, l: 7_400_000 },
    season: "تمام سال",
    lasts: "۸ تا ۱۲ روز",
    care: "غنچه‌های لیلیوم به‌ترتیب باز می‌شوند. پرچم‌های هر گل را همان روز اول با دستمال جدا کنید تا لک نیندازند.",
    cats: true,
  },
  {
    slug: "kharaman",
    name: "خرامان",
    kindOf: "آنتوریوم و شیپوری در سرامیک",
    story: "دو شاخه آنتوریوم هلویی و یک شاخه شیپوری سفید. کم‌گل و کشیده، با خط‌هایی که جای خالی اطرافشان را هم زیبا می‌کند.",
    for: ["home", "congrats", "thanks"],
    contents: ["آنتوریوم هلویی", "گل شیپوری سفید", "گلدان سرامیکی دست‌ساز"],
    color: "warm",
    kind: "vase",
    prices: { s: 1_900_000, m: 2_700_000, l: 4_600_000 },
    season: "تمام سال",
    lasts: "۲ تا ۳ هفته",
    care: "آنتوریوم هفته‌ها تازه می‌ماند. آب را هفته‌ای دو بار عوض کنید و گلدان را از باد کولر دور نگه دارید.",
  },
  {
    slug: "zemestaneh",
    name: "زمستانه",
    kindOf: "دسته‌گل شقایق نعمانی و آلاله",
    story: "شقایق نعمانی سفید با دل تیره، آلاله‌ی سفید و رزهایی به رنگ کاراملی. روشن و گرم، حتی در سردترین روزهای سال.",
    for: ["congrats", "love", "thanks", "birthday"],
    contents: ["شقایق نعمانی سفید", "آلاله‌ی سفید", "رز کاراملی", "برگ زیتون"],
    wide: "home/window",
    color: "white",
    kind: "hand",
    prices: { s: 3_100_000, m: 4_600_000, l: 7_900_000 },
    season: "زمستان و اوایل بهار",
    lasts: "۵ تا ۸ روز",
    care: "شقایق نعمانی شب‌ها بسته و روزها باز می‌شود. از شوفاژ دور نگهش دارید.",
  },
  {
    slug: "sepideh",
    name: "سپیده",
    kindOf: "آلاله‌ی سفید در پیمانه‌ی فلزی",
    story: "چند شاخه آلاله‌ی سفید با ساقه‌های بلند، در یک پیمانه‌ی فلزی قدیمی. کم‌گل و آرام، مناسب میز کار یا کنار پنجره.",
    for: ["sympathy", "home", "thanks", "family"],
    contents: ["آلاله‌ی سفید", "غنچه‌ی آلاله", "پیمانه‌ی فلزی"],
    color: "white",
    kind: "vase",
    prices: { s: 1_700_000, m: 2_500_000, l: 4_300_000 },
    season: "اواخر پاییز تا بهار",
    lasts: "۷ تا ۹ روز",
    care: "آلاله در جای خنک بیشتر می‌ماند. آب گلدان را کم بریزید و هر روز تازه کنید.",
  },
  {
    slug: "baharkhab",
    name: "بهارخواب",
    kindOf: "رز باغی در گلدان دودی",
    story: "رز باغی گلبهی، آلاله‌ی شیری و شاخه‌ای توت زینتی در گلدان شیشه‌ای دودی. ترکیبی جمع‌وجور و گرم برای میز پذیرایی.",
    for: ["home", "love", "thanks"],
    contents: ["رز باغی گلبهی", "آلاله‌ی شیری", "شاخه‌ی توت زینتی", "گلدان شیشه‌ای دودی"],
    color: "pink",
    kind: "vase",
    prices: { s: 2_100_000, m: 3_100_000, l: 5_400_000 },
    season: "زمستان و بهار",
    lasts: "۶ تا ۸ روز",
    care: "نور غیرمستقیم برایش بهتر است. رز باغی که کامل باز شد، با احتیاط جابه‌جایش کنید؛ گلبرگ‌هایش سبک‌اند.",
  },
  {
    slug: "abrisham",
    name: "ابریشم",
    kindOf: "میخک و ژیپسوفیلا با روبان ساتن",
    story: "میخک سفید و ژیپسوفیلا، پیچیده در تور نرم و روبان ساتن صورتی. سبک و ظریف، مناسب عقد، تولد و قدم نورسیده.",
    for: ["congrats", "birthday", "love"],
    contents: ["میخک سفید", "ژیپسوفیلا", "تور گلبهی", "روبان ساتن صورتی"],
    color: "pink",
    kind: "hand",
    prices: { s: 1_900_000, m: 2_800_000, l: 4_900_000 },
    season: "تمام سال",
    lasts: "۱۰ تا ۱۴ روز",
    care: "میخک از ماندگارترین گل‌هاست. کافی است هر سه روز آبش را عوض کنید.",
  },
  {
    slug: "khatereh",
    name: "خاطره",
    kindOf: "دسته‌گل ماندگار با علف پامپاس",
    story: "رز و داوودی به رنگ‌های زرشکی و خاکی، با هیدر و علف پامپاس. بیشتر شاخه‌هایش خشک می‌شوند و ماه‌ها می‌مانند.",
    for: ["love", "home", "birthday"],
    contents: ["رز کالباسی", "داوودی", "ارکیده‌ی زرشکی", "هیدر", "علف پامپاس", "روبان ابریشمی"],
    color: "red",
    kind: "hand",
    prices: { s: 3_300_000, m: 4_900_000, l: 8_300_000 },
    season: "تمام سال",
    lasts: "۱ تا ۲ هفته تازه، چند ماه خشک",
    care: "اگر می‌خواهید خشک بماند، بعد از یک هفته دسته را وارونه در جای تاریک و خشک آویزان کنید.",
  },
  {
    slug: "aram",
    name: "آرام",
    kindOf: "هورتانسیای سفید در گلدان شیشه‌ای",
    story: "هورتانسیای سفید در گلدان شیاردار با پایه‌ی طلایی. پرحجم، ساده و رسمی؛ انتخابی مطمئن برای دفتر کار و پذیرایی.",
    for: ["home", "sympathy", "thanks", "congrats"],
    contents: ["هورتانسیای سفید", "گلدان شیشه‌ای با پایه‌ی طلایی"],
    color: "white",
    kind: "vase",
    prices: { s: 3_500_000, m: 5_300_000, l: 9_200_000 },
    season: "تمام سال",
    lasts: "۷ تا ۱۰ روز",
    care: "اگر گل بی‌حال شد، سرش را نیم ساعت در آب خنک بخوابانید. هورتانسیا از گلبرگ هم آب می‌خورد.",
  },
  {
    slug: "yadegar",
    name: "یادگار",
    kindOf: "گل خشک در گلدان شیشه‌ای",
    story: "لیمونیوم خشک با رنگ یاسی کهنه در گلدان شیشه‌ای دودی. نه آب می‌خواهد و نه نور؛ فقط یک جای آرام.",
    for: ["home", "thanks", "love"],
    contents: ["لیمونیوم خشک", "گلدان شیشه‌ای دودی"],
    color: "pink",
    kind: "vase",
    prices: { s: 1_400_000, m: 2_000_000, l: 3_300_000 },
    season: "تمام سال",
    lasts: "بیش از یک سال",
    care: "دور از رطوبت و آفتاب مستقیم نگهش دارید و گاهی با سشوار سرد گردش را بگیرید.",
  },
  {
    slug: "sobh-jome",
    name: "صبح جمعه",
    kindOf: "لاله‌ی سفید، بدون گلدان",
    story: "یک بغل لاله‌ی سفید با برگ‌های سبز تیره، ساده بسته شده. چای را دم کنید و بقیه‌ی صبح را به لاله‌ها بسپارید.",
    for: ["home", "thanks", "family", "birthday", "sympathy"],
    contents: ["لاله‌ی سفید"],
    color: "white",
    kind: "hand",
    prices: { s: 1_600_000, m: 2_400_000, l: 4_200_000 },
    season: "دی تا اردیبهشت",
    lasts: "۵ تا ۷ روز",
    care: "لاله در گلدان هم قد می‌کشد و سمت نور خم می‌شود. آب کم و خنک بریزید و گلدان را بچرخانید.",
  },
  {
    slug: "asraneh",
    name: "عصرانه",
    kindOf: "سه شاخه رز در بطری شیشه‌ای",
    story: "سه شاخه رز آجری با برگ سرخس در یک بطری کوچک. هدیه‌ای جمع‌وجور برای وقتی که سرزده به دیدن کسی می‌روید.",
    for: ["thanks", "home", "family", "care"],
    contents: ["رز آجری", "برگ سرخس", "بطری شیشه‌ای", "نخ کنفی"],
    color: "warm",
    kind: "vase",
    prices: { s: 850_000, m: 1_250_000, l: 2_200_000 },
    sizeNotes: { s: "دو شاخه رز", m: "سه شاخه، مثل عکس", l: "شش شاخه رز" },
    season: "تمام سال",
    lasts: "۷ تا ۱۰ روز",
    care: "دهانه‌ی بطری تنگ است و آبش زود کم می‌شود. هر روز نگاهی به آن بیندازید.",
  },
  {
    slug: "taraneh",
    name: "ترانه",
    kindOf: "دسته‌گل رز باغی و اکالیپتوس",
    story: "رز باغی صورتی کم‌رنگ، شب‌بوی سفید و شاخه‌های رهای اکالیپتوس. نرم و پرحجم است و برای دسته‌ی عروس هم مناسب.",
    for: ["love", "congrats", "birthday"],
    contents: ["رز باغی صورتی", "شب‌بوی سفید", "میخک سفید", "اکالیپتوس"],
    color: "pink",
    kind: "hand",
    prices: { s: 4_100_000, m: 6_200_000, l: 10_400_000 },
    season: "زمستان و بهار",
    lasts: "۵ تا ۸ روز",
    care: "ساقه‌ها را زیر آب کوتاه کنید. شب‌بو آب را زود کدر می‌کند، پس هر روز آبش را تازه کنید.",
  },
  {
    slug: "nazanin",
    name: "نازنین",
    kindOf: "آلاله‌ی صورتی در گلدان شیشه‌ای",
    story: "آلاله‌های صورتی کم‌رنگ با گلبرگ‌های لایه‌لایه. هر روز کمی بازتر می‌شوند و تا آخر هفته شکل دیگری دارند.",
    for: ["birthday", "love", "care", "thanks"],
    contents: ["آلاله‌ی صورتی", "آلاله‌ی سفید", "گلدان استوانه‌ای شیشه‌ای"],
    color: "pink",
    kind: "vase",
    prices: { s: 1_800_000, m: 2_700_000, l: 4_700_000 },
    season: "اواخر پاییز تا بهار",
    lasts: "۷ تا ۹ روز",
    care: "ساقه‌ی آلاله توخالی است. آب را تا یک‌سوم گلدان بریزید و هر روز عوض کنید.",
  },
  {
    slug: "mahtab",
    name: "مهتاب",
    kindOf: "لیلیوم پرپر در گلدان سرامیکی",
    story: "لیلیوم پرپر سفید و صورتی در گلدانی شیاردار. غنچه‌ها یکی پس از دیگری باز می‌شوند و عطر ملایمشان چند روز در خانه می‌ماند.",
    for: ["love", "home", "congrats"],
    contents: ["لیلیوم پرپر صورتی", "لیلیوم پرپر سفید", "گلدان سرامیکی شیاردار"],
    color: "pink",
    kind: "vase",
    prices: { s: 3_600_000, m: 5_200_000, l: 8_600_000 },
    season: "تمام سال",
    lasts: "۱۰ تا ۱۴ روز",
    care: "گلدان را دور از آفتاب مستقیم بگذارید و هر سه روز آبش را تازه کنید. گل‌های پژمرده را بچینید تا غنچه‌های بعدی باز شوند.",
    cats: true,
  },
  {
    slug: "mahroo",
    name: "ماه‌رو",
    kindOf: "صدتومانی سفید در گلدان شیشه‌ای",
    story: "صدتومانی سفید و پرحجم در گلدان شیشه‌ای دهان‌گشاد. باوقار است و بی هیچ توضیحی احترام را می‌رساند.",
    for: ["sympathy", "congrats", "home"],
    contents: ["صدتومانی سفید", "گلدان شیشه‌ای دهان‌گشاد"],
    color: "white",
    kind: "vase",
    prices: { s: 4_200_000, m: 6_300_000, l: 11_000_000 },
    season: "اردیبهشت و خرداد؛ بقیه‌ی سال با سفارش قبلی",
    lasts: "۵ تا ۷ روز",
    care: "اگر می‌خواهید دیرتر باز شود، گلدان را شب‌ها در جای خنک بگذارید.",
  },
  {
    slug: "delbar",
    name: "دلبر",
    kindOf: "رز قرمز در گلدان تیره",
    story: "رز قرمز درشت در گلدان سرامیکی زغالی. انتخابی همیشگی برای سالگرد، خواستگاری، یا یک شب معمولی که می‌خواهید خاص شود.",
    for: ["love", "birthday"],
    contents: ["رز قرمز هلندی", "گلدان سرامیکی زغالی"],
    color: "red",
    kind: "vase",
    prices: { s: 2_800_000, m: 4_200_000, l: 7_600_000 },
    season: "تمام سال",
    lasts: "۷ تا ۱۰ روز",
    care: "رز آب زیاد می‌خواهد. دوسوم گلدان را پر نگه دارید و هر دو روز نیم سانت از ته ساقه‌ها ببرید.",
  },
  {
    slug: "baghcheh",
    name: "باغچه",
    kindOf: "سبد گل با صدتومانی و رز",
    story: "صدتومانی سفید، رز هلویی و بداغ در سبد حصیری. پر از گل و بی‌نیاز از گلدان؛ همان‌طور که می‌رسد، روی میز می‌نشیند.",
    for: ["congrats", "birthday", "family", "care", "thanks"],
    contents: ["صدتومانی سفید", "رز هلویی", "گل بداغ", "لیسیانتوس سفید", "سبد حصیری", "روبان توری"],
    color: "mixed",
    kind: "vase",
    prices: { s: 4_400_000, m: 6_600_000, l: 11_200_000 },
    season: "بهار و اوایل تابستان",
    lasts: "۵ تا ۸ روز",
    care: "گل‌ها در اسفنج خیس‌اند. هر روز یک لیوان آب آرام روی اسفنج بریزید.",
  },
  {
    slug: "yalda",
    name: "یلدا",
    kindOf: "رز نارنجی در گلدان چینی",
    story: "رز نارنجی، دانه‌های قرمز هایپریکوم و برگ‌های تیره در گلدان چینی. رنگ انار و نور شمع، برای شب یلدا و دورهمی‌های زمستانی.",
    for: ["home", "congrats", "birthday", "thanks"],
    contents: ["رز نارنجی", "ژربرای مینیاتوری", "لیسیانتوس", "هایپریکوم قرمز", "گلدان چینی"],
    color: "warm",
    kind: "vase",
    prices: { s: 4_000_000, m: 5_900_000, l: 9_800_000 },
    season: "پاییز و زمستان",
    lasts: "۸ تا ۱۰ روز",
    care: "هر روز کمی آب به گلدان اضافه کنید. هایپریکوم بعد از رزها هم چند هفته می‌ماند.",
  },
  {
    slug: "negin",
    name: "نگین",
    kindOf: "ارکیده‌ی سفید گلدانی",
    story: "ارکیده‌ی فالانوپسیس سفید در گلدان ساده. گل‌هایش دو تا سه ماه می‌مانند و با مراقبت درست، سال بعد دوباره باز می‌شوند.",
    for: ["congrats", "thanks", "home", "care"],
    contents: ["ارکیده‌ی فالانوپسیس سفید", "گلدان ساده"],
    color: "white",
    kind: "vase",
    prices: { s: 2_600_000, m: 3_900_000, l: 7_200_000 },
    sizeNotes: { s: "یک شاخه گل", m: "دو شاخه، مثل عکس", l: "دو گلدان دوشاخه" },
    season: "تمام سال",
    lasts: "۲ تا ۳ ماه",
    care: "هفته‌ای یک بار آب کافی است. بگذارید آب اضافه از گلدان خارج شود و ریشه در آب نماند.",
  },
];

const bySlug = new Map(everyProduct.map((p) => [p.slug, p]));
export const product = (slug: string) => bySlug.get(slug);
/** What the shop shows. */
export const products: readonly Product[] = Object.keys(IN_DAYLIGHT).map((slug) => bySlug.get(slug)!);

/** Three for every season, the largest first. What their `season` says has to agree. */
export const SEASON_PICKS: Record<(typeof SEASONS)[number], readonly [string, string, string]> = {
  بهار: ["parvaneh", "baharkhab", "narenjestan"],
  تابستان: ["narenjestan", "shahrivar", "nasim"],
  پاییز: ["mehregan", "shahrivar", "narenjestan"],
  زمستان: ["zemestaneh", "baharkhab", "sepideh"],
};

export const related = (p: Product, count = 3) =>
  products
    .filter((o) => o !== p)
    .toSorted((a, b) => close(b, p) - close(a, p))
    .slice(0, count);
const close = (a: Product, b: Product) => a.for.filter((s) => b.for.includes(s)).length * 2 + Number(a.color === b.color) * 2 + Number(a.for[0] === b.for[0]);
