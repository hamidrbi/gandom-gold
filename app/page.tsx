import Link from "../components/link";
import {
  ArrowDown,
  ArrowDownLeft,
  Box,
  Calculator,
  Gem,
  Gift,
  MapPin,
  ScanFace,
  Sparkles,
} from "lucide-react";
import {
  base,
  collections,
  contact,
  groups,
  image,
  money,
  pieces,
  tools,
} from "../lib/catalog";
import { WheatReveal } from "../components/wheat";
import { HomeMotion } from "../components/motion";
import { Cards } from "../components/shop";

const categoryNames = ["انگشتر", "گردنبند", "دستبند", "گوشواره"];
export const metadata = {
  alternates: { canonical: (base || "/gandom-gold") + "/" },
};
export default function Home() {
  return (
    <>
      <HomeMotion />
      <section className="hero">
        <img
          className="hero-image"
          src={image("hero")}
          srcSet={image("hero-small") + " 960w, " + image("hero") + " 1536w"}
          sizes="100vw"
          alt="انگشتر طلایی با نگین سبز روی مخمل زمردی"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <p className="english">
              <WheatReveal />
              <span dir="ltr">THE ART OF GOLD</span>
            </p>
            <h1>
              درخشش، آغازِ
              <br />
              یک داستان تازه است.
            </h1>
            <p>هر قطعه طلا، روایتی از زیبایی و لحظه‌های ماندگار.</p>
            <div className="button-row">
              <Link className="button gold" href="/collections/">
                کشف کلکسیون‌ها <ArrowDownLeft size={16} />
              </Link>
              <Link className="button outline" href="/shop/">
                ورود به گالری
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-bottom wrap">
          <a href="#collections" aria-label="رفتن به کلکسیون‌ها">
            <ArrowDown size={16} />
          </a>
          <span dir="ltr">
            GANDOM GOLD GALLERY <i />
          </span>
        </div>
      </section>
      <section className="rates" aria-label="خلاصه نرخ طلا">
        <div className="wrap">
          <span>
            <Gem size={18} /> <b>طلای ۱۸ عیار</b>{" "}
            <span className="rate-tag">نرخ نمونه</span>
          </span>
          <strong>
            {money(7600000)} <small>هر گرم</small>
          </strong>
          <Link href="/calculator/">
            محاسبه قیمت <ArrowDownLeft size={16} />
          </Link>
        </div>
      </section>
      <section className="wrap editorial" id="collections">
        <div className="section-head">
          <div>
            <p className="english">THE COLLECTIONS</p>
            <h2>کلکسیون‌های گندم</h2>
            <p>قطعه‌ای برای هر داستان، طرحی برای هر سلیقه.</p>
          </div>
          <Link className="text-link" href="/collections/">
            همه کلکسیون‌ها <ArrowDownLeft size={17} />
          </Link>
        </div>
        <div className="collection-grid">
          {[collections[0], collections[2], collections[3]].map(
            ([key, title, en, index, desc], i) => (
              <article key={key}>
                <Link className="photo-link" href={"/collection/" + key + "/"}>
                  <img
                    loading="lazy"
                    src={image(i === 1 ? "bridal" : "piece-" + index)}
                    alt={title}
                  />
                  <span>
                    <ArrowDownLeft size={20} />
                  </span>
                </Link>
                <div>
                  <small dir="ltr">{en}</small>
                  <h3>
                    <Link href={"/collection/" + key + "/"}>{title}</Link>
                  </h3>
                  <p>{desc}</p>
                </div>
              </article>
            ),
          )}
        </div>
      </section>
      <section className="split philosophy">
        <div className="feature-photo">
          <img
            loading="lazy"
            src={image("editorial")}
            alt="جزئیات یک گردنبند طلایی در نور گرم"
          />
        </div>
        <div className="split-copy">
          <p className="english">GANDOM GOLD</p>
          <h2>زیبایی در جزئیات است</h2>
          <p>
            یک قطعه طلا می‌تواند یادآور یک گفتگو، یک قرار یا نخستین دیدار باشد.
            در ویترین مفهومی گندم، فرم و بافت را از نزدیک ببینید و طرحی را پیدا
            کنید که با داستان شما پیوند دارد.
          </p>
          <Link className="button outline" href="/about/">
            داستان گندم <ArrowDownLeft size={16} />
          </Link>
        </div>
      </section>
      <section className="wrap editorial">
        <div className="section-head">
          <div>
            <p className="english">THE JEWELRY EDIT</p>
            <h2>جواهرات را از نزدیک ببینید</h2>
          </div>
          <Link className="text-link" href="/categories/">
            همه دسته‌بندی‌ها <ArrowDownLeft size={17} />
          </Link>
        </div>
        <div className="category-grid">
          {groups.slice(0, 4).map(([key, label, art], i) => (
            <section key={key}>
              <Link href={"/category/" + key + "/"}>
                <img src={image("piece-" + art)} alt="" loading="lazy" />
                <div>
                  <h3>{categoryNames[i] || label}</h3>
                  <ArrowDownLeft size={18} />
                </div>
              </Link>
            </section>
          ))}
        </div>
      </section>
      <section className="soft">
        <div className="wrap editorial">
          <div className="section-head">
            <div>
              <h2>تازه‌های ویترین</h2>
              <p>گزیده‌ای از طرح‌های مفهومی گندم</p>
            </div>
            <Link className="text-link" href="/new/">
              مشاهده تازه‌ها <ArrowDownLeft size={16} />
            </Link>
          </div>
          <Cards items={[pieces[0], pieces[13], pieces[19], pieces[27]]} />
        </div>
      </section>
      <section className="split signature">
        <div className="feature-photo">
          <img
            loading="lazy"
            src={image("hero")}
            srcSet={image("hero-small") + " 960w, " + image("hero") + " 1536w"}
            sizes="100vw"
            alt="نمای نزدیک انگشتر با نگین زمرد"
          />
        </div>
        <div className="split-copy">
          <p className="english">EMERALD SIGNATURE</p>
          <h2>امضای زمرد</h2>
          <p>
            انعکاس نور بر لبه‌های طلا و عمق رنگ سبز را در کلکسیون امضای گندم کشف
            کنید.
          </p>
          <div className="button-row">
            <Link className="button gold" href="/collection/emerald/">
              کشف کلکسیون
            </Link>
            <Link className="button outline" href="/studio/">
              <Box size={17} />
              نمای سه‌بعدی
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap editorial">
        <div className="section-head">
          <div>
            <h2>برای لحظه‌های شما</h2>
          </div>
        </div>
        <div className="link-grid">
          {[
            ["bridal", "طلای عروس"],
            ["wedding", "حلقه‌های ازدواج"],
            ["lightweight", "طلای سبک"],
            ["lightweight", "کلکسیون مینیمال"],
            ["nameplates", "طلای شخصی‌سازی‌شده"],
          ].map(([key, title], i) => (
            <section key={title}>
              <Link
                href={
                  i === 3 ? "/collection/minimal/" : "/category/" + key + "/"
                }
              >
                <span>{title}</span>
                <ArrowDownLeft size={17} />
              </Link>
            </section>
          ))}
        </div>
      </section>
      <section className="studio-band">
        <div className="wrap editorial">
          <div className="section-head">
            <div>
              <p className="english">GANDOM STUDIO</p>
              <h2>استودیو گندم</h2>
              <p>از اولین ایده تا انتخاب قطعه‌ای که به شما می‌آید.</p>
            </div>
          </div>
          <div className="tool-grid">
            {tools
              .filter((_, i) => [0, 1, 2, 4, 5, 6, 7, 8, 9].includes(i))
              .map(([key, title, desc], i) => {
                const Icon = [
                  Box,
                  ScanFace,
                  Calculator,
                  Sparkles,
                  Gem,
                  Gift,
                  Calculator,
                  ScanFace,
                  Sparkles,
                ][i];
                return (
                  <section key={key}>
                    <Link href={"/" + key + "/"}>
                      <Icon size={22} />
                      <h3>{title}</h3>
                      <p>{desc}</p>
                      <ArrowDownLeft size={16} />
                    </Link>
                  </section>
                );
              })}
          </div>
        </div>
      </section>
      <section className="wrap editorial">
        <div className="section-head">
          <div>
            <h2>مجله گندم</h2>
          </div>
          <Link className="text-link" href="/journal/">
            همه راهنماها <ArrowDownLeft size={17} />
          </Link>
        </div>
        <div className="link-grid">
          {[
            ["craft", "هنر ساخت و اجرت"],
            ["buy", "راهنمای خرید طلا"],
            ["care", "نگهداری از زیورآلات"],
          ].map(([key, title]) => (
            <section key={key}>
              <Link href={"/article/" + key + "/"}>
                {title}
                <ArrowDownLeft size={16} />
              </Link>
            </section>
          ))}
        </div>
      </section>
      <section className="visit">
        <div className="wrap">
          <MapPin />
          <h2>دیدار در بازار شاهرود</h2>
          <p>{contact.address}</p>
          <div className="button-row">
            <Link className="button gold" href="/gallery-visit/">
              برنامه‌ریزی بازدید
            </Link>
            <section>
              <a className="button outline" href={contact.instagram}>
                اینستاگرام گندم
              </a>
            </section>
          </div>
        </div>
      </section>
      <section className="wrap final-cta">
        <h2>داستان خودتان را پیدا کنید</h2>
        <Link className="button dark" href="/collections/">
          کشف کلکسیون‌ها <ArrowDownLeft size={16} />
        </Link>
      </section>
    </>
  );
}
