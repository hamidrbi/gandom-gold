"use client";
import Link from "./link";
import {
  ArrowDownLeft,
  Heart,
  Camera,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import {
  base,
  collections,
  contact,
  groups,
  normalize,
  pieces,
  tools,
} from "../lib/catalog";

export function Brand() {
  return (
    <Link className="brand" href="/">
      <img src={base + "/mark.svg"} alt="" width="44" height="44" />
      <span>
        گندم<small dir="ltr">GANDOM GOLD GALLERY</small>
      </span>
    </Link>
  );
}
const nav = [
  ["/", "خانه"],
  ["/shop/", "فروشگاه"],
  ["/collections/", "کلکسیون‌ها"],
  ["/category/bridal/", "طلای عروس"],
  ["/studio/", "استودیو"],
  ["/journal/", "مجله"],
  ["/contact/", "تماس"],
];
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState("menu");
  const [query, setQuery] = useState("");
  function open(next: string) {
    setMode(next);
    dialog.current?.showModal();
  }
  const matching = normalize(query)
    ? pieces
        .filter((p) =>
          normalize(p.name + " " + p.en).includes(normalize(query)),
        )
        .slice(0, 7)
    : [];
  return (
    <>
      <a className="skip" href="#content">
        رفتن به محتوا
      </a>
      <div className="topline">
        <Link href="/contact/" className="top-contact">
          گالری طلا و جواهر گندم · شاهرود
        </Link>
        <Link href="/price-board/">
          تابلوی نرخ نمونه <ArrowDownLeft size={12} />
        </Link>
      </div>
      <header className="header">
        <div className="head-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="منوی اصلی">
            {nav.map(([href, label]) => (
              <Link
                aria-current={path === href ? "page" : undefined}
                href={href}
                key={href}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="actions">
            <button aria-label="جستجوی محصولات" onClick={() => open("search")}>
              <Search />
            </button>
            <Link href="/wishlist/" aria-label="علاقه‌مندی‌ها">
              <Heart />
            </Link>
            <Link href="/inquiry/" aria-label="لیست استعلام">
              <ShoppingBag />
            </Link>
            <button aria-label="باز کردن منو" onClick={() => open("menu")}>
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        className="nav-dialog"
        aria-label={mode === "search" ? "جستجوی محصولات" : "منوی گالری"}
      >
        <button
          className="close"
          aria-label="بستن"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {mode === "search" ? (
          <>
            <h2>جستجوی گالری</h2>
            <label>
              نام محصول
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="menu-links">
              {matching.map((p) => (
                <Link
                  onClick={() => dialog.current?.close()}
                  key={p.id}
                  href={"/product/" + p.id + "/"}
                >
                  {p.name}
                </Link>
              ))}
            </div>
            {query && !matching.length && <p role="status">محصولی پیدا نشد.</p>}
            <Link
              className="button"
              onClick={() => dialog.current?.close()}
              href={"/shop/?q=" + encodeURIComponent(query)}
            >
              نمایش در فروشگاه
            </Link>
          </>
        ) : (
          <>
            <h2>گشت‌وگذار در گندم</h2>
            <div className="menu-grid">
              {[
                nav,
                tools.map(([key, title]) => ["/" + key + "/", title]),
                collections.map(([key, title]) => [
                  "/collection/" + key + "/",
                  title,
                ]),
                groups.map(([key, title]) => ["/category/" + key + "/", title]),
              ].map((links, i) => (
                <div className="menu-links" key={i}>
                  {links.map(([href, label]) => (
                    <Link
                      key={href}
                      onClick={() => dialog.current?.close()}
                      href={href}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
      </dialog>
      <main id="content">{children}</main>
      <footer className="footer" id="footer">
        <div className="footer-grid wrap">
          <div>
            <Brand />
            <p>درخشش، آغاز یک داستان تازه است.</p>
            <p>{contact.address}</p>
            <a dir="ltr" href={"tel:" + contact.phone}>
              {contact.phone}
            </a>
          </div>
          <div>
            <h3>گالری</h3>
            <Link href="/shop/">فروشگاه</Link>
            <Link href="/collections/">کلکسیون‌ها</Link>
            <Link href="/gallery-visit/">بازدید حضوری</Link>
            <Link href="/about/">درباره گندم</Link>
          </div>
          <div>
            <h3>راهنما</h3>
            <Link href="/journal/">مجله گندم</Link>
            <Link href="/faq/">پرسش‌های متداول</Link>
            <Link href="/compare/">مقایسه محصولات</Link>
            <Link href="/saved/">طرح‌های ذخیره‌شده</Link>
          </div>
          <div>
            <h3>ارتباط با گندم</h3>
            <a href={contact.instagram}>
              <Camera size={16} /> اینستاگرام گالری
            </a>
            <Link href="/contact/">تماس با ما</Link>
            <Link href="/privacy/">حریم خصوصی</Link>
            <Link href="/terms/">شرایط استفاده</Link>
          </div>
        </div>
        <div className="footnote wrap">
          <span>ویترین مفهومی · اطلاعات تماس در انتظار تأیید مالک</span>
          <b dir="ltr">DESIGNED BY HAMID.IWEB</b>
        </div>
      </footer>
    </>
  );
}
