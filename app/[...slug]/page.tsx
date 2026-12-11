import type { Metadata } from "next";
import Link from "../../components/link";
import { notFound } from "next/navigation";
import { ArrowDownLeft } from "lucide-react";
import {
  base,
  collections,
  contact,
  groups,
  image,
  pieces,
  pieceById,
  tools,
} from "../../lib/catalog";
import { articles } from "../../lib/journal";
import { Catalog, Lists, Product } from "../../components/shop";
import {
  Bridal,
  Calculator,
  Gift,
  NameStudio,
  Rates,
  SizeGuide,
  StyleFinder,
} from "../../components/tools";
import { TryOn } from "../../components/try-on";
import { Studio } from "../../components/studio";

const singles = {
  shop: [
    "فروشگاه گندم",
    "کاتالوگ طرح‌های مفهومی گندم و قیمت‌های آزمایشی به تومان.",
  ],
  categories: [
    "دسته‌بندی جواهرات",
    "زیورآلات را بر اساس نوع قطعه در ویترین مفهومی مرور کنید.",
  ],
  collections: [
    "کلکسیون‌های گندم",
    "هشت برداشت از زیبایی، از امضای زمرد تا عشق طلایی.",
  ],
  new: [
    "تازه‌های ویترین",
    "طرح‌هایی از دسته‌های مختلف برای کشف ایده‌های تازه.",
  ],
  wishlist: ["علاقه‌مندی‌ها", "قطعه‌هایی که در این مرورگر نشان کرده‌اید."],
  compare: [
    "مقایسه محصولات",
    "وزن، سبک و قیمت آزمایشی حداکثر چهار طرح را کنار هم ببینید.",
  ],
  inquiry: [
    "لیست استعلام",
    "انتخاب‌های خود را مرور کنید و پیش‌نویس استعلام را آماده کنید.",
  ],
  saved: [
    "طرح‌های ذخیره‌شده",
    "پلاک‌ها، سبک‌ها و ترکیب‌های عروس ذخیره‌شده در این مرورگر.",
  ],
  journal: [
    "مجله گندم",
    "راهنماهایی برای انتخاب، اندازه‌گیری و نگهداری زیورآلات.",
  ],
  about: ["داستان گندم", "گندم، گالری طلا و جواهر در بازار شاهرود است."],
  contact: [
    "تماس با گندم",
    "برای پرسش درباره طرح‌ها، ساعت مراجعه و خدمات گالری تماس بگیرید.",
  ],
  "gallery-visit": [
    "بازدید از گالری",
    "گالری گندم در ابتدای بازار سرپوشیده شاهرود قرار دارد.",
  ],
  faq: ["پرسش‌های متداول", "پاسخ به پرسش‌های متداول درباره ویترین گندم."],
  privacy: ["حریم خصوصی", "پردازش تصویر و نگهداری داده‌ها در نسخه نمایشی."],
  terms: ["شرایط استفاده", "شرایط استفاده از ویترین مفهومی گندم."],
} satisfies Record<string, readonly [string, string]>;
const extra = Object.fromEntries(
  tools.map(([id, title, desc]) => [id, [title, desc]]),
);
type Params = Promise<{ slug: string[] }>;
function describe(slug: string[]) {
  const [section, id] = slug;
  if (slug.length === 1)
    return singles[section as keyof typeof singles] || extra[section];
  if (slug.length !== 2) return undefined;
  if (section === "product") {
    const p = pieceById(id);
    return p ? [p.name, p.description] : undefined;
  }
  if (section === "category") {
    const row = groups.find((g) => g[0] === id);
    return row ? [row[1], "محصولات مفهومی دسته " + row[1] + "."] : undefined;
  }
  if (section === "collection") {
    const row = collections.find((c) => c[0] === id);
    return row ? [row[1], row[4]] : undefined;
  }
  if (section === "article") {
    const row = articles.find((a) => a[0] === id);
    return row ? [row[1], row[2]] : undefined;
  }
}
export function generateStaticParams() {
  return [
    ...Object.keys(singles).map((key) => [key]),
    ...tools.map(([key]) => [key]),
    ...groups.map(([key]) => ["category", key]),
    ...collections.map(([key]) => ["collection", key]),
    ...articles.map(([key]) => ["article", key]),
    ...pieces.map((p) => ["product", p.id]),
  ].map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = describe(slug);
  return info
    ? {
        title: info[0],
        description: info[1],
        alternates: {
          canonical: (base || "/gandom-gold") + "/" + slug.join("/") + "/",
        },
      }
    : {};
}
function GalleryContact() {
  return (
    <div className="detail-grid">
      <div className="panel">
        <h2>نشانی گالری</h2>
        <p>{contact.address}</p>
        <p>
          برای هماهنگی ساعت مراجعه با گالری تماس بگیرید. شماره‌ها و نشانی در
          انتظار تأیید مالک‌اند.
        </p>
        <div className="button-row">
          <a className="button dark" dir="ltr" href={"tel:" + contact.phone}>
            {contact.phone}
          </a>
          <a className="button" dir="ltr" href={"tel:" + contact.alt}>
            {contact.alt}
          </a>
          <a className="button" href={contact.instagram}>
            اینستاگرام گندم
          </a>
        </div>
      </div>
      <img src={image("editorial")} alt="تصویر مفهومی جواهرات گندم" />
    </div>
  );
}
function Single({ section }: { section: string }) {
  switch (section) {
    case "shop":
      return <Catalog />;
    case "new":
      return <Catalog newOnly />;
    case "budget":
      return <Catalog budgetTool />;
    case "collections":
      return (
        <div className="product-grid">
          {collections.map(([key, title, en, art, desc]) => (
            <article className="product" key={key}>
              <Link className="product-image" href={"/collection/" + key + "/"}>
                <img
                  loading="lazy"
                  src={image(key === "royal" ? "bridal" : "piece-" + art)}
                  alt=""
                />
              </Link>
              <div className="product-info">
                <small dir="ltr">{en}</small>
                <h2 style={{ fontSize: "1.35rem" }}>
                  <Link href={"/collection/" + key + "/"}>{title}</Link>
                </h2>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      );
    case "categories":
      return (
        <div className="category-grid">
          {groups.map(([key, label, art]) => (
            <section key={key}>
              <Link href={"/category/" + key + "/"}>
                <img src={image("piece-" + art)} alt="" loading="lazy" />
                <div>
                  <h2 style={{ fontSize: "1.2rem" }}>{label}</h2>
                  <ArrowDownLeft size={17} />
                </div>
              </Link>
            </section>
          ))}
        </div>
      );
    case "calculator":
      return <Calculator />;
    case "price-board":
      return <Rates />;
    case "gift":
      return <Gift />;
    case "bridal-studio":
      return <Bridal />;
    case "name-studio":
      return <NameStudio />;
    case "size":
      return <SizeGuide />;
    case "style":
      return <StyleFinder />;
    case "try-on":
      return <TryOn />;
    case "studio":
      return <Studio />;
    case "wishlist":
    case "compare":
    case "inquiry":
    case "saved":
      return <Lists bucket={section} />;
    case "journal":
      return (
        <div className="link-grid">
          {articles.map(([key, title]) => (
            <article key={key}>
              <Link href={"/article/" + key + "/"}>
                {title}
                <ArrowDownLeft size={17} />
              </Link>
            </article>
          ))}
        </div>
      );
    case "gallery-visit":
    case "contact":
      return <GalleryContact />;
    case "about":
      return (
        <>
          <div className="split philosophy">
            <div className="feature-photo">
              <img src={image("editorial")} alt="گردنبند طلا در نور گرم" />
            </div>
            <div className="split-copy">
              <p className="english">THE ART OF GOLD</p>
              <h2>درخشش، آغاز یک داستان تازه است.</h2>
              <p>
                این ویترین با الهام از سبز زمردی و خوشه گندم شکل گرفته است.
                لوگوتایپ و کلکسیون‌های این نسخه پیشنهاد طراحی برای گالری شاهرود
                هستند.
              </p>
              <Link className="button gold" href="/gallery-visit/">
                مسیر مراجعه حضوری
              </Link>
            </div>
          </div>
        </>
      );
    case "faq":
      return (
        <div className="list-stack">
          {[
            [
              "آیا می‌توانم خرید کنم؟",
              "این نسخه برای مرور طرح‌ها و تهیه پیش‌نویس استعلام است. برای پرسیدن درباره محصولات واقعی، با گالری تماس بگیرید.",
            ],
            [
              "قیمت‌ها از کجا می‌آیند؟",
              "نرخ و مشخصات دمو نمونه‌اند و برای مقایسه در این ویترین استفاده می‌شوند.",
            ],
            [
              "چطور از انتخاب‌هایم استعلام بگیرم؟",
              "محصول را به لیست استعلام اضافه کنید، خلاصه را کپی کنید و در صورت تمایل از راه تماس خودتان پیگیری کنید.",
            ],
            [
              "عکس شخصی کجا ذخیره می‌شود؟",
              "ابزار پرو عکس را در حافظه همین صفحه پردازش می‌کند. تنها در صورت انتخاب دریافت تصویر، نسخه‌ای روی دستگاه ذخیره می‌شود.",
            ],
          ].map(([q, a]) => (
            <details className="panel" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      );
    case "privacy":
      return (
        <div className="article">
          <h2>تصویر شخصی</h2>
          <p>
            پرو مجازی از یک فایل محلی و بوم تصویری استفاده می‌کند. خروجی به
            درخواست شما روی دستگاه ذخیره می‌شود.
          </p>
          <h2>داده‌های مرورگر</h2>
          <p>
            علاقه‌مندی، مقایسه، سابقه بازدید، استعلام و طرح‌ها در حافظه مرورگر
            نگهداری می‌شوند. با پاک کردن داده‌های سایت در مرورگر، این فهرست‌ها
            حذف می‌شوند.
          </p>
          <h2>لینک‌های بیرونی</h2>
          <p>
            باز کردن اینستاگرام یا برنامه تماس به اقدام شما وابسته است و در محیط
            مقصد انجام می‌شود.
          </p>
        </div>
      );
    case "terms":
      return (
        <div className="article">
          <h2>کاربرد ویترین</h2>
          <p>
            محصولات، وزن‌ها، عیار و قیمت‌های این نسخه مفهومی و آزمایشی‌اند. برای
            پرسش درباره فروش واقعی و مشخصات قطعه، با گالری تماس بگیرید.
          </p>
          <h2>استعلام و اندازه‌گیری</h2>
          <p>
            متن استعلام یک پیش‌نویس قابل کپی است. اندازه‌های راهنما را با ابزار
            گالری تأیید کنید. پیش‌نمایش پلاک برای تصمیم درباره ظاهر طرح آماده
            شده است.
          </p>
          <Link href="/contact/">راه‌های تماس با گندم</Link>
        </div>
      );
    default:
      return null;
  }
}
export default async function Route({ params }: { params: Params }) {
  const { slug } = await params,
    [section, id] = slug;
  const info = describe(slug);
  if (!info) notFound();
  const group = section === "category" ? groups.find((g) => g[0] === id) : null;
  const collection =
    section === "collection" ? collections.find((c) => c[0] === id) : null;
  const product = section === "product" ? pieceById(id) : null;
  const article =
    section === "article" ? articles.find((a) => a[0] === id) : null;
  const art = group
    ? "piece-" + group[2]
    : collection
      ? collection[0] === "royal"
        ? "bridal"
        : "piece-" + collection[3]
      : null;
  const parent = product
    ? ["/shop/", "فروشگاه"]
    : article
      ? ["/journal/", "مجله"]
      : group
        ? ["/categories/", "دسته‌بندی‌ها"]
        : collection
          ? ["/collections/", "کلکسیون‌ها"]
          : null;
  return (
    <div className="interior wrap">
      <nav className="breadcrumbs" aria-label="مسیر صفحه">
        <Link href="/">خانه</Link> /{" "}
        {parent && (
          <>
            <Link href={parent[0]}>{parent[1]}</Link> /{" "}
          </>
        )}
        {info[0]}
      </nav>
      {product ? (
        <Product piece={product} />
      ) : (
        <>
          <header className={"page-head" + (art ? " with-art" : "")}>
            <div>
              <h1>{info[0]}</h1>
              {!article && <p>{info[1]}</p>}
              {collection && (
                <Link className="text-link" href="#collection-pieces">
                  دیدن قطعه‌ها <ArrowDownLeft size={15} />
                </Link>
              )}
            </div>
            {art && <img src={image(art)} alt={info[0]} />}
          </header>
          {group ? (
            <Catalog group={group[0]} />
          ) : collection ? (
            <div id="collection-pieces">
              <Catalog collection={collection[0]} />
            </div>
          ) : article ? (
            <article className="article">
              <p>{article[2]}</p>
              <h2>در مقایسه به چه توجه کنیم؟</h2>
              <p>{article[3]}</p>
              <h2>پیش از انتخاب</h2>
              <p>{article[4]}</p>
              {article[0] === "invoice" && (
                <p>
                  <a href="https://ibahoosham.ir/divanlaw/law/law-9531407?all=1">
                    متن قانون مالیات بر ارزش افزوده
                  </a>{" "}
                  · بررسی ۲۰ آذر ۱۴۰۵
                </p>
              )}
              <Link className="button" href="/journal/">
                بازگشت به مجله
              </Link>
            </article>
          ) : (
            <Single section={section} />
          )}
        </>
      )}
    </div>
  );
}
