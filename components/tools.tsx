"use client";
import Link from "./link";
import { useEffect, useState } from "react";
import { useHydrated } from "./use-hydrated";
import { Cards, Select, copyText, updateList } from "./shop";
import {
  collections,
  groups,
  metals,
  money,
  occasions,
  pieces,
  pieceById,
  styles,
} from "../lib/catalog";
import { calculateGold, numeric } from "../lib/gold";

const options = (items: readonly string[]) => items.map((v) => [v, v]);
const amount = (value: string) => numeric(value);
export function Calculator() {
  const [fields, setFields] = useState({
    rate: "7600000",
    weight: "2",
    work: "12",
    profit: "7",
    tax: "10",
    extras: "0",
    discount: "0",
  });
  const [workMode, setWorkMode] = useState<"percent" | "amount">("percent");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const p = new URLSearchParams(location.search);
      const weight = p.get("weight"),
        fee = p.get("fee");
      if (weight || fee)
        setFields((old) => ({
          ...old,
          weight: weight || old.weight,
          work: fee || old.work,
        }));
      if (fee) setWorkMode("amount");
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const price = calculateGold({
    rate: amount(fields.rate),
    weight: amount(fields.weight),
    work: amount(fields.work),
    workMode,
    profit: amount(fields.profit),
    tax: amount(fields.tax),
    extras: amount(fields.extras),
    discount: amount(fields.discount),
  });
  const labels = {
    rate: "نرخ هر گرم طلای ۱۸ عیار (تومان)",
    weight: "وزن خالص طلا (گرم)",
    work: workMode === "amount" ? "اجرت ثابت (تومان)" : "اجرت (درصد)",
    profit: "سود فروشنده (درصد)",
    tax: "مالیات آزمایشی (درصد)",
    extras: "هزینه سنگ و متعلقات (تومان)",
    discount: "تخفیف از مجموع (تومان)",
  };
  const names = {
    gold: "اصل طلا",
    labor: "اجرت ساخت",
    margin: "سود فروشنده",
    levy: "مالیات آزمایشی",
    extras: "سنگ و متعلقات",
    discount: "تخفیف",
    total: "مجموع تقریبی",
  };
  return (
    <div className="detail-grid">
      <div className="panel">
        <div className="form-grid">
          <Select
            label="نوع اجرت"
            value={workMode}
            onChange={(v) => {
              const next = v === "amount" ? "amount" : "percent";
              setWorkMode(next);
              setFields({
                ...fields,
                work: next === "amount" ? "500000" : "12",
              });
            }}
            options={[
              ["percent", "درصد از اصل طلا"],
              ["amount", "مبلغ ثابت"],
            ]}
            blank={false}
          />
          {Object.entries(fields).map(([key, value]) => (
            <label key={key}>
              {labels[key as keyof typeof fields]}
              <input
                inputMode="decimal"
                maxLength={24}
                value={value}
                onChange={(e) =>
                  setFields({ ...fields, [key]: e.target.value })
                }
              />
            </label>
          ))}
        </div>
      </div>
      <div className="panel">
        <p>محاسبه آزمایشی؛ قیمت رسمی گالری نیست</p>
        {price ? (
          <dl className="bill">
            {Object.entries(price).map(([key, value]) => (
              <div key={key}>
                <dt>{names[key as keyof typeof names]}</dt>
                <dd>{money(value)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p role="alert">
            مقدار ورودی را بررسی کنید. نرخ و وزن باید مثبت باشند، درصدها بین صفر
            و ۱۰۰ و تخفیف حداکثر برابر مجموع باشد.
          </p>
        )}
        <p>
          در این شبیه‌سازی، سود از اصل طلا و اجرت محاسبه می‌شود. مالیات فقط بر
          اجرت و سود اعمال می‌شود. هزینه متعلقات جداگانه اضافه می‌شود.
        </p>
        <p>
          <a href="https://ibahoosham.ir/divanlaw/law/law-9531407?all=1">
            متن ماده ۲۶ قانون مالیات بر ارزش افزوده
          </a>{" "}
          · بررسی ۲۰ آذر ۱۴۰۵. نرخ و مبنای سود برای دمو قابل تنظیم‌اند.
        </p>
      </div>
    </div>
  );
}
export function Rates() {
  return (
    <div className="panel">
      <p>
        داده نمونه برای نمایش رابط. واحد اونس دلار است و دیگر ردیف‌ها به تومان
        هستند.
      </p>
      <dl className="bill">
        {[
          ["طلای ۱۸ عیار، هر گرم", money(7600000)],
          ["طلای ۲۴ عیار، هر گرم", money(10133333)],
          ["مثقال طلا", money(32920000)],
          ["سکه امامی", money(86500000)],
          ["نیم‌سکه", money(47500000)],
          ["ربع‌سکه", money(27200000)],
          ["اونس جهانی", "۲٬۸۰۰ دلار"],
        ].map(([label, price]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{price}</dd>
          </div>
        ))}
      </dl>
      <Link className="button dark" href="/calculator/">
        محاسبه قیمت نمونه
      </Link>
    </div>
  );
}
export function Gift() {
  const hydrated = useHydrated();
  const [person, setPerson] = useState("همسر"),
    [occasion, setOccasion] = useState("تولد"),
    [budget, setBudget] = useState("30000000"),
    [style, setStyle] = useState(""),
    [group, setGroup] = useState(""),
    [weight, setWeight] = useState("");
  const [result, setResult] = useState<string[] | null>(null),
    [status, setStatus] = useState("");
  function suggest(e: React.FormEvent) {
    e.preventDefault();
    const max = amount(budget);
    if (!Number.isFinite(max) || max <= 0) {
      setStatus("بودجه را به تومان وارد کنید.");
      setResult(null);
      return;
    }
    const score = (p: (typeof pieces)[number]) =>
      Number(p.occasion === occasion) * 4 +
      Number(p.style === style) * 5 +
      Number(
        weight === "light"
          ? p.weight < 2.8
          : weight === "heavy" && p.weight >= 2.8,
      ) *
        3 +
      Number(person === "همسر" && ["rings", "necklaces"].includes(p.group)) *
        2 +
      Number(person === "مادر" && ["earrings", "bracelets"].includes(p.group)) *
        2 +
      Number(person === "دوست" && p.style === "مینیمال") * 2 +
      p.price / max;
    const found = pieces
      .filter((p) => p.price <= max && (!group || p.group === group))
      .sort((a, b) => score(b) - score(a))
      .slice(0, 8);
    setResult(found.map((p) => p.id));
    setStatus(
      found.length
        ? "پیشنهادهای متناسب با انتخاب‌های شما"
        : "در این بازه پیشنهادی پیدا نشد.",
    );
  }
  return (
    <>
      <form className="panel" onSubmit={suggest}>
        <div className="form-grid">
          <Select
            label="هدیه برای چه کسی است؟"
            value={person}
            onChange={setPerson}
            options={options(["همسر", "مادر", "دوست", "خودم"])}
            blank={false}
          />
          <Select
            label="مناسبت"
            value={occasion}
            onChange={setOccasion}
            options={options(occasions)}
            blank={false}
          />
          <label>
            بودجه هدیه (تومان)
            <input
              inputMode="decimal"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </label>
          <Select
            label="سبک"
            value={style}
            onChange={setStyle}
            options={options(styles)}
          />
          <Select
            label="نوع زیورآلات"
            value={group}
            onChange={setGroup}
            options={groups.map(([id, label]) => [id, label])}
          />
          <Select
            label="ترجیح وزن"
            value={weight}
            onChange={setWeight}
            options={[
              ["light", "سبک"],
              ["heavy", "سنگین"],
            ]}
          />
        </div>
        <button className="button dark spaced" disabled={!hydrated}>
          دیدن پیشنهادها
        </button>
      </form>
      <p className="results" role="status">
        {status}
      </p>
      {result && (
        <>
          <Cards
            items={result.flatMap((id) => {
              const p = pieceById(id);
              return p ? [p] : [];
            })}
          />
          <Link className="button spaced" href="/compare/">
            مشاهده مقایسه
          </Link>
        </>
      )}
    </>
  );
}
export function Bridal() {
  const [budget, setBudget] = useState("80000000"),
    [style, setStyle] = useState(""),
    [status, setStatus] = useState(""),
    [summaryOpen, setSummaryOpen] = useState(false);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const categories = [
    ["sets", "سرویس"],
    ["wedding", "حلقه ازدواج"],
    ["bracelets", "دستبند"],
    ["earrings", "گوشواره"],
  ];
  const chosen = Object.values(selected).flatMap((id) => {
    const p = pieceById(id);
    return p ? [p] : [];
  });
  const total = chosen.reduce((n, p) => n + p.price, 0),
    weight = chosen.reduce((n, p) => n + p.weight, 0);
  const summary =
    chosen.map((p) => p.name).join("، ") +
    " · " +
    money(total) +
    " · " +
    weight.toLocaleString("fa-IR") +
    " گرم";
  return (
    <div className="detail-grid">
      <div className="panel">
        <div className="form-grid">
          <label>
            بودجه عروس (تومان)
            <input
              inputMode="decimal"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </label>
          <Select
            label="سبک دلخواه"
            value={style}
            onChange={(v) => {
              setStyle(v);
              setSelected({});
            }}
            options={options(styles.slice(0, 6))}
          />
          {categories.map(([id, title]) => (
            <Select
              key={id}
              label={title}
              value={selected[id] || ""}
              onChange={(v) => setSelected({ ...selected, [id]: v })}
              options={[
                ["", "انتخاب قطعه"],
                ...pieces
                  .filter(
                    (p) => p.group === id && (!style || p.style === style),
                  )
                  .map((p) => [p.id, p.name + " · " + money(p.price)]),
              ]}
              blank={false}
            />
          ))}
        </div>
      </div>
      <div className="panel">
        <h2>ترکیب انتخابی</h2>
        <p>
          {chosen.length
            ? summary
            : "برای دیدن مجموع، یک یا چند قطعه انتخاب کنید."}
        </p>
        {(!Number.isFinite(amount(budget)) || amount(budget) <= 0) && (
          <p role="alert">بودجه باید عددی مثبت باشد.</p>
        )}
        {total > amount(budget) && (
          <p role="alert">مجموع از بودجه تعیین‌شده بیشتر است.</p>
        )}
        <div className="button-row">
          <button
            className="button dark"
            disabled={!chosen.length}
            onClick={() =>
              setStatus(
                updateList("saved", { id: "ترکیب طلای عروس", detail: summary }),
              )
            }
          >
            ذخیره انتخاب‌ها
          </button>
          <button
            className="button"
            disabled={!chosen.length}
            onClick={() => setSummaryOpen(!summaryOpen)}
          >
            پیش‌نویس مشاوره
          </button>
        </div>
        {summaryOpen && chosen.length > 0 && (
          <div className="spaced">
            <p>درخواست مشاوره آزمایشی · {summary}</p>
            <button
              className="button"
              onClick={async () => setStatus(await copyText(summary))}
            >
              کپی پیش‌نویس
            </button>
            <Link className="button" href="/contact/">
              راه‌های تماس
            </Link>
          </div>
        )}
        <p role="status">{status}</p>
      </div>
    </div>
  );
}
export function NameStudio() {
  const [name, setName] = useState("گندم"),
    [metal, setMetal] = useState(metals[0]),
    [font, setFont] = useState("serif"),
    [size, setSize] = useState("48"),
    [chain, setChain] = useState("soft"),
    [charm, setCharm] = useState(""),
    [status, setStatus] = useState("");
  const clean = name.trim(),
    valid =
      clean.length > 0 && /^[\p{L}\p{M}\p{Zs}\u200c\u200d-]+$/u.test(clean);
  const summary =
    "پلاک اسم " +
    clean +
    " · " +
    metal +
    " · " +
    (font === "serif" ? "کلاسیک" : "امروزی") +
    " · " +
    (chain === "soft" ? "زنجیر ظریف" : "زنجیر حلقه‌دار") +
    (charm ? " · " + charm : "");
  const tone =
    metal === metals[1]
      ? "#e4e6ed"
      : metal === metals[2]
        ? "#e6a08b"
        : "#e7c77f";
  return (
    <div className="detail-grid">
      <div className="panel">
        <div className="form-grid">
          <label>
            نام فارسی یا انگلیسی
            <input
              dir="auto"
              maxLength={24}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <Select
            label="شیوه نوشتار"
            value={font}
            onChange={setFont}
            options={[
              ["serif", "کلاسیک"],
              ["sans", "امروزی"],
            ]}
            blank={false}
          />
          <Select
            label="رنگ طلا"
            value={metal}
            onChange={setMetal}
            options={options(metals)}
            blank={false}
          />
          <Select
            label="زنجیر"
            value={chain}
            onChange={setChain}
            options={[
              ["soft", "ظریف"],
              ["bold", "حلقه‌دار"],
            ]}
            blank={false}
          />
          <Select
            label="تزئین"
            value={charm}
            onChange={setCharm}
            options={[
              ["", "ساده"],
              ["قلب", "قلب"],
              ["ستاره", "ستاره"],
            ]}
            blank={false}
          />
          <label>
            اندازه پیش‌نمایش
            <input
              type="range"
              min="24"
              max="74"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            />
          </label>
        </div>
        <p className="spaced">پیش‌نمایش مفهومی پلاک اسم</p>
        {!valid && (
          <p role="alert">یک نام با حروف فارسی یا انگلیسی وارد کنید.</p>
        )}
        <div className="button-row">
          <button
            className="button dark"
            disabled={!valid}
            onClick={() =>
              setStatus(
                updateList("saved", { id: "پلاک " + clean, detail: summary }),
              )
            }
          >
            ذخیره طرح
          </button>
          <button
            className="button"
            disabled={!valid}
            onClick={async () => setStatus(await copyText(summary))}
          >
            کپی خلاصه طرح
          </button>
        </div>
        <p role="status">{status}</p>
      </div>
      <div>
        <div className="design-preview">
          <svg
            viewBox="0 0 640 290"
            role="img"
            aria-label="پیش‌نمایش گردنبند با پلاک اسم"
          >
            <path
              d="M25 25 Q110 155 245 161 M395 161 Q530 155 615 25"
              stroke={tone}
              fill="none"
              strokeWidth={chain === "soft" ? 3 : 7}
              strokeDasharray={chain === "soft" ? undefined : "5 3"}
            />
            <foreignObject x="35" y="130" width="570" height="130">
              <div
                dir="auto"
                style={{
                  textAlign: "center",
                  color: tone,
                  fontFamily:
                    font === "serif"
                      ? "Cormorant Garamond, Vazirmatn Variable"
                      : "Vazirmatn Variable",
                  fontSize: Number(size),
                  overflowWrap: "anywhere",
                }}
              >
                {valid ? clean : ""}{" "}
                {charm === "قلب" ? "♡" : charm === "ستاره" ? "✧" : ""}
              </div>
            </foreignObject>
          </svg>
        </div>
        {valid && (
          <p className="spaced" dir="auto">
            {summary}
          </p>
        )}
        <Link className="text-link" href="/saved/">
          طرح‌های ذخیره‌شده
        </Link>
      </div>
    </div>
  );
}
export function SizeGuide() {
  const [dimension, setDimension] = useState("17"),
    [mode, setMode] = useState("diameter");
  const value = amount(dimension),
    result = mode === "diameter" ? value * Math.PI : value;
  return (
    <div className="detail-grid">
      <div className="panel">
        <Select
          label="روش اندازه‌گیری"
          value={mode}
          onChange={(v) => {
            setMode(v);
            setDimension(v === "diameter" ? "17" : "54");
          }}
          options={[
            ["diameter", "قطر داخلی انگشتر"],
            ["circumference", "محیط انگشت"],
          ]}
          blank={false}
        />
        <label>
          اندازه (میلی‌متر)
          <input
            inputMode="decimal"
            value={dimension}
            onChange={(e) => setDimension(e.target.value)}
          />
        </label>
        <p className="spaced" role="status">
          {result >= 38 && result <= 90
            ? "سایز تقریبی اروپایی: " +
              Math.round(result).toLocaleString("fa-IR")
            : "اندازه را در بازه متعارف وارد کنید."}
        </p>
        <p>
          خط‌کش را از مرکز انگشتر بگذرانید و از لبه داخلی تا لبه داخلی بخوانید.
          برای دستبند دور مچ و برای گردنبند طول دلخواه را با متر نرم مشخص کنید.
          اندازه نهایی را با طلافروش بررسی کنید.
        </p>
      </div>
      <div className="panel">
        <h2>تبدیل قطر به سایز</h2>
        <dl className="bill">
          {[15, 16, 17, 18, 19, 20, 21].map((v) => (
            <div key={v}>
              <dt>{v.toLocaleString("fa-IR")} میلی‌متر</dt>
              <dd>{Math.round(v * Math.PI).toLocaleString("fa-IR")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
export function StyleFinder() {
  const [look, setLook] = useState(styles[0]),
    [metal, setMetal] = useState(metals[0]),
    [daily, setDaily] = useState("روزمره"),
    [shown, setShown] = useState(false),
    [status, setStatus] = useState("");
  const collection =
    collections[
      daily === "مراسم"
        ? 2
        : look === styles[0]
          ? 4
          : look === styles[1]
            ? 1
            : 0
    ];
  return (
    <>
      <div className="panel">
        <div className="form-grid">
          <Select
            label="فرم دلخواه"
            value={look}
            onChange={(v) => {
              setLook(v);
              setShown(false);
            }}
            options={options(styles)}
            blank={false}
          />
          <Select
            label="رنگ ترجیحی"
            value={metal}
            onChange={(v) => {
              setMetal(v);
              setShown(false);
            }}
            options={options(metals)}
            blank={false}
          />
          <Select
            label="زمان استفاده"
            value={daily}
            onChange={(v) => {
              setDaily(v);
              setShown(false);
            }}
            options={options(["روزمره", "مراسم"])}
            blank={false}
          />
        </div>
        <button className="button dark spaced" onClick={() => setShown(true)}>
          نمایش سبک پیشنهادی
        </button>
      </div>
      {shown && (
        <div className="spaced">
          <h2>
            {look} با {metal}
          </h2>
          <div className="button-row">
            <Link
              className="button"
              href={"/collection/" + collection[0] + "/"}
            >
              {collection[1]}
            </Link>
            <button
              className="button"
              onClick={() =>
                setStatus(
                  updateList("saved", {
                    id: "سبک " + look,
                    detail: metal + " · " + collection[1],
                  }),
                )
              }
            >
              ذخیره نتیجه
            </button>
          </div>
          <p role="status">{status}</p>
          <Cards
            items={pieces
              .filter((p) => p.style === look && p.metal === metal)
              .slice(0, 4)}
          />
        </div>
      )}
    </>
  );
}
