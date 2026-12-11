"use client";
import Link from "./link";
import { Eye, Heart, Scale, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  demo,
  groups,
  image,
  metals,
  money,
  normalize,
  pieces,
  pieceById,
  styles,
  contact,
  type Piece,
} from "../lib/catalog";
import { numeric } from "../lib/gold";

type Bucket = "wishlist" | "compare" | "inquiry" | "recent" | "saved";
type Entry = { id: string; detail?: string };
const empty: Entry[] = [];
const snapshots = new Map<string, { raw: string | null; items: Entry[] }>();
function get(bucket: Bucket): Entry[] {
  try {
    const raw = localStorage.getItem("gandom-" + bucket);
    const old = snapshots.get(bucket);
    if (old?.raw === raw) return old.items;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const items = Array.isArray(parsed)
      ? parsed.filter(
          (v): v is Entry =>
            v !== null &&
            typeof v === "object" &&
            typeof v.id === "string" &&
            (v.detail === undefined || typeof v.detail === "string"),
        )
      : [];
    snapshots.set(bucket, { raw, items });
    return items;
  } catch {
    return empty;
  }
}
const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("gandom-list", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gandom-list", callback);
  };
};
function useList(bucket: Bucket) {
  return useSyncExternalStore(
    subscribe,
    () => get(bucket),
    () => empty,
  );
}
export function updateList(bucket: Bucket, item: Entry, toggle = false) {
  const old = get(bucket);
  const exists = old.some((entry) => entry.id === item.id);
  if (bucket === "compare" && !exists && old.length >= 4)
    return "حداکثر چهار محصول برای مقایسه انتخاب کنید.";
  const removed = toggle && exists;
  const next = removed
    ? old.filter((entry) => entry.id !== item.id)
    : [item, ...old.filter((entry) => entry.id !== item.id)].slice(
        0,
        bucket === "recent" ? 8 : 120,
      );
  try {
    localStorage.setItem("gandom-" + bucket, JSON.stringify(next));
    window.dispatchEvent(new Event("gandom-list"));
    return removed ? "حذف شد." : "در این مرورگر ذخیره شد.";
  } catch {
    return "ذخیره‌سازی در این مرورگر در دسترس نیست.";
  }
}
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return "متن کپی شد.";
  } catch {
    return "کپی خودکار ممکن نیست. متن را انتخاب و کپی کنید.";
  }
}
function Actions({ piece, detail = "" }: { piece: Piece; detail?: string }) {
  const wishlist = useList("wishlist"),
    compare = useList("compare"),
    inquiry = useList("inquiry");
  const [status, setStatus] = useState("");
  return (
    <>
      <div className="card-actions">
        {(
          [
            ["wishlist", "علاقه‌مندی", Heart, wishlist],
            ["compare", "مقایسه", Scale, compare],
            ["inquiry", "استعلام", ShoppingBag, inquiry],
          ] as const
        ).map(([key, title, Icon, list]) => (
          <button
            type="button"
            key={key}
            aria-pressed={list.some((item) => item.id === piece.id)}
            aria-label={title + " " + piece.name}
            title={title}
            onClick={() =>
              setStatus(
                updateList(key, { id: piece.id, detail }, key !== "inquiry"),
              )
            }
          >
            <Icon size={17} />
            <span>{title}</span>
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {status}
      </span>
      {status && <small className="action-status">{status}</small>}
    </>
  );
}
export function Cards({ items }: { items: Piece[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [quick, setQuick] = useState<Piece | null>(null);
  return (
    <>
      <div className="product-grid">
        {items.map((piece) => (
          <article className="product" key={piece.id}>
            <Link className="product-image" href={"/product/" + piece.id + "/"}>
              <img
                loading="lazy"
                src={image(piece.art)}
                alt={"تصویر مفهومی " + piece.label}
              />
            </Link>
            <div className="product-info">
              <small>{demo}</small>
              <h3>
                <Link href={"/product/" + piece.id + "/"}>{piece.name}</Link>
              </h3>
              <p>
                {piece.style} · {piece.weight.toLocaleString("fa-IR")} گرم
              </p>
              <strong>{money(piece.price)}</strong>
              <Actions piece={piece} />
              <button
                type="button"
                className="quick"
                onClick={() => {
                  setQuick(piece);
                  ref.current?.showModal();
                }}
              >
                <Eye size={16} /> نگاه سریع
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={ref} className="quick-dialog" aria-label="نگاه سریع">
        <button
          className="close"
          aria-label="بستن"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        {quick && (
          <>
            <img src={image(quick.art)} alt={quick.name} />
            <small>{demo}</small>
            <h2>{quick.name}</h2>
            <p>{quick.description}</p>
            <p>{money(quick.price)}</p>
            <Link
              className="button dark"
              href={"/product/" + quick.id + "/"}
              onClick={() => ref.current?.close()}
            >
              جزئیات محصول
            </Link>
          </>
        )}
      </dialog>
    </>
  );
}
export function Catalog({
  group,
  collection,
  newOnly = false,
  budgetTool = false,
}: {
  group?: string;
  collection?: string;
  newOnly?: boolean;
  budgetTool?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(group || "");
  const [budget, setBudget] = useState(budgetTool ? "25000000" : "");
  const [weight, setWeight] = useState("");
  const [karat, setKarat] = useState("");
  const [style, setStyle] = useState("");
  const [metal, setMetal] = useState("");
  const [order, setOrder] = useState(budgetTool ? "near" : "featured");
  const [limit, setLimit] = useState(12);
  const recent = useList("recent");
  useEffect(() => {
    function sync() {
      const params = new URLSearchParams(location.search);
      setQuery(params.get("q") || "");
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const ceiling = budget ? numeric(budget) : Infinity,
    maxWeight = weight ? numeric(weight) : Infinity;
  const result = pieces.filter(
    (p) =>
      (!newOnly || p.id.endsWith("-avina") || p.id.endsWith("-roshna")) &&
      (!collection || p.collection === collection) &&
      (!category || p.group === category) &&
      p.price <= ceiling &&
      p.weight <= maxWeight &&
      (!karat || p.karat === Number(karat)) &&
      (!style || p.style === style) &&
      (!metal || p.metal === metal) &&
      normalize(query)
        .split(" ")
        .every((term) =>
          normalize(p.name + " " + p.en + " " + p.label).includes(term),
        ),
  );
  const sorted = [...result].sort((a, b) =>
    order === "cheap"
      ? a.price - b.price
      : order === "expensive" || order === "near"
        ? b.price - a.price
        : order === "weight"
          ? a.weight - b.weight
          : 0,
  );
  const seen = recent
    .flatMap((entry) => {
      const p = pieceById(entry.id);
      return p ? [p] : [];
    })
    .slice(0, 4);
  return (
    <>
      <div className="filter-grid">
        <label>
          جستجوی محصول
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(12);
            }}
            placeholder="مثلاً انگشتر آوینا"
          />
        </label>
        {!group && (
          <Select
            label="دسته‌بندی"
            value={category}
            onChange={setCategory}
            options={groups.map(([id, label]) => [id, label])}
          />
        )}
        <label>
          حداکثر بودجه (تومان)
          <input
            inputMode="decimal"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </label>
        {budgetTool && (
          <label>
            تنظیم بودجه
            <input
              type="range"
              min={5000000}
              max={70000000}
              step={1000000}
              value={Number.isFinite(ceiling) ? ceiling : 25000000}
              onChange={(e) => setBudget(e.target.value)}
            />
          </label>
        )}
        <label>
          حداکثر وزن (گرم)
          <input
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </label>
        <Select
          label="عیار"
          value={karat}
          onChange={setKarat}
          options={[
            ["18", "۱۸ عیار"],
            ["24", "۲۴ عیار"],
          ]}
        />
        <Select
          label="سبک"
          value={style}
          onChange={setStyle}
          options={styles.map((v) => [v, v])}
        />
        <Select
          label="رنگ طلا"
          value={metal}
          onChange={setMetal}
          options={metals.map((v) => [v, v])}
        />
        <Select
          label="مرتب‌سازی"
          value={order}
          onChange={setOrder}
          options={[
            ["featured", "منتخب"],
            ["cheap", "ارزان‌ترین"],
            ["expensive", "گران‌ترین"],
            ["weight", "سبک‌ترین"],
            ["near", "نزدیک‌ترین به بودجه"],
          ]}
          blank={false}
        />
      </div>
      <p role="status" className="results">
        {Number.isNaN(ceiling) || Number.isNaN(maxWeight)
          ? "بودجه و وزن را با عدد مثبت وارد کنید."
          : sorted.length
            ? sorted.length.toLocaleString("fa-IR") + " محصول مفهومی"
            : "محصولی با این انتخاب‌ها پیدا نشد."}
      </p>
      <Cards items={sorted.slice(0, limit)} />
      {sorted.length > limit && (
        <button
          className="button dark spaced"
          onClick={() => setLimit(limit + 12)}
        >
          نمایش بیشتر
        </button>
      )}
      {!!seen.length && !group && !collection && (
        <section className="spaced">
          <h2>اخیراً مشاهده‌شده</h2>
          <Cards items={seen} />
        </section>
      )}
    </>
  );
}
export function Select({
  label,
  value,
  onChange,
  options,
  blank = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly string[])[];
  blank?: boolean;
}) {
  return (
    <label>
      {label}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {blank && <option value="">همه</option>}
        {options.map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Product({ piece }: { piece: Piece }) {
  const [angle, setAngle] = useState(false),
    [size, setSize] = useState(""),
    [metal, setMetal] = useState(piece.metal),
    [zoom, setZoom] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    updateList("recent", { id: piece.id });
  }, [piece.id]);
  return (
    <>
      <div className="detail-grid">
        <div>
          <button
            className="detail-photo"
            aria-label="بزرگ‌نمایی تصویر"
            onClick={() => {
              setZoom(false);
              ref.current?.showModal();
            }}
          >
            <img
              src={image(angle ? piece.art + "-detail" : piece.art)}
              alt={piece.name}
            />
            <Eye size={22} />
          </button>
          <div className="button-row thumb-row">
            <button aria-pressed={!angle} onClick={() => setAngle(false)}>
              نمای کامل
            </button>
            <button aria-pressed={angle} onClick={() => setAngle(true)}>
              برش جزئیات
            </button>
          </div>
        </div>
        <div>
          <p>{demo}</p>
          <h1>{piece.name}</h1>
          <p>{piece.description}</p>
          <strong>
            {money(piece.price)} <small>قیمت آزمایشی</small>
          </strong>
          <dl className="specs">
            {[
              ["وزن نمونه", piece.weight.toLocaleString("fa-IR") + " گرم"],
              ["عیار نمونه", "۱۸"],
              ["متریال", piece.material],
              ["سنگ", piece.stone],
              ["اجرت آزمایشی", money(piece.fee)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="form-grid">
            <Select
              label="رنگ پیشنهادی"
              value={metal}
              onChange={setMetal}
              options={metals.map((v) => [v, v])}
              blank={false}
            />
            <label>
              سایز یا طول دلخواه
              <input
                maxLength={24}
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </label>
          </div>
          <Actions
            piece={piece}
            detail={[metal, size && "سایز: " + size].filter(Boolean).join("، ")}
          />
          <div className="utility-links">
            <Link href="/size/">راهنمای سایز</Link>
            <Link
              href={"/calculator/?weight=" + piece.weight + "&fee=" + piece.fee}
            >
              محاسبه قیمت
            </Link>
            <Link href="/inquiry/">درخواست مشاوره</Link>
            {[
              "rings",
              "wedding",
              "bracelets",
              "necklaces",
              "nameplates",
            ].includes(piece.group) && (
              <Link href="/studio/">نمونه‌های سه‌بعدی هم‌دسته</Link>
            )}
          </div>
        </div>
      </div>
      <dialog ref={ref} className="lightbox" aria-label="تصویر محصول">
        <button
          className="close"
          aria-label="بستن"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <button
          className="lightbox-img"
          aria-label={zoom ? "کاهش بزرگ‌نمایی" : "افزایش بزرگ‌نمایی"}
          onClick={() => setZoom(!zoom)}
        >
          <img
            className={zoom ? "zoomed" : ""}
            src={image(angle ? piece.art + "-detail" : piece.art)}
            alt={piece.name}
          />
        </button>
      </dialog>
      <section className="spaced">
        <h2>قطعه‌های مشابه</h2>
        <Cards
          items={piece.related.flatMap((id) => {
            const related = pieceById(id);
            return related ? [related] : [];
          })}
        />
      </section>
    </>
  );
}
export function Lists({
  bucket,
}: {
  bucket: "wishlist" | "compare" | "inquiry" | "saved";
}) {
  const list = useList(bucket);
  const [note, setNote] = useState(""),
    [status, setStatus] = useState("");
  const selection = list.flatMap((entry) => {
    const p = pieceById(entry.id);
    return p ? [{ ...entry, p }] : [];
  });
  const summary = [
    "استعلام آزمایشی گالری گندم",
    ...selection.map(({ p, detail }) =>
      [p.name, detail, money(p.price)].filter(Boolean).join(" · "),
    ),
    note,
  ]
    .filter(Boolean)
    .join("\n");
  if (!list.length)
    return (
      <div className="panel">
        <p>هنوز انتخابی ذخیره نشده است.</p>
        <Link
          className="button dark"
          href={bucket === "saved" ? "/name-studio/" : "/shop/"}
        >
          {bucket === "saved" ? "استودیوی پلاک اسم" : "مشاهده فروشگاه"}
        </Link>
      </div>
    );
  if (bucket === "wishlist")
    return <Cards items={selection.map(({ p }) => p)} />;
  return (
    <>
      <div className="list-stack">
        {bucket === "saved"
          ? list.map((entry) => (
              <article className="panel" key={entry.id}>
                <h2>{entry.id}</h2>
                <p>{entry.detail}</p>
                <button onClick={() => updateList(bucket, entry, true)}>
                  حذف طرح
                </button>
              </article>
            ))
          : selection.map(({ p, detail }) => (
              <article className="list-item" key={p.id}>
                <img src={image(p.art)} alt="" />
                <div>
                  <Link href={"/product/" + p.id + "/"}>{p.name}</Link>
                  <p>
                    {p.style} · {p.weight.toLocaleString("fa-IR")} گرم ·{" "}
                    {money(p.price)}
                  </p>
                  {detail && <p>{detail}</p>}
                </div>
                <button
                  aria-label={"حذف " + p.name}
                  onClick={() => updateList(bucket, { id: p.id }, true)}
                >
                  <X size={18} />
                </button>
              </article>
            ))}
      </div>
      {bucket === "inquiry" && (
        <div className="panel spaced">
          <h2>خلاصه استعلام</h2>
          <label>
            توضیحات انتخاب شما
            <textarea
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
          <p>پیش‌نویس این صفحه در مرورگر شما آماده می‌شود.</p>
          <pre>{summary}</pre>
          <div className="button-row">
            <button
              className="button dark"
              onClick={async () => setStatus(await copyText(summary))}
            >
              کپی خلاصه
            </button>
            <a className="button" href={"tel:" + contact.phone}>
              تماس با گالری
            </a>
            <a className="button" href={contact.instagram}>
              اینستاگرام
            </a>
          </div>
          <p role="status">{status}</p>
        </div>
      )}
    </>
  );
}
