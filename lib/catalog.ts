export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const image = (name: string) => base + "/images/" + name + ".webp";
export const money = (value: number) =>
  value.toLocaleString("fa-IR") + " تومان";
export const demo = "محصول مفهومی دمو";
export const contact = {
  phone: "09121735576",
  alt: "09122730049",
  address: "شاهرود، بازار سرپوشیده، ابتدای بازار، پلاک ۳",
  instagram: "https://www.instagram.com/gandom.goldgallery7/",
};
export const groups = [
  ["rings", "انگشتر", 0],
  ["necklaces", "گردنبند", 4],
  ["bracelets", "دستبند", 8],
  ["earrings", "گوشواره", 12],
  ["bangles", "النگو", 9],
  ["chains", "زنجیر", 5],
  ["pendants", "پلاک", 6],
  ["nameplates", "پلاک اسم", 7],
  ["sets", "سرویس طلا", 12],
  ["half-sets", "نیم‌ست", 13],
  ["wedding", "حلقه ازدواج", 1],
  ["bridal", "طلای عروس", 14],
  ["men", "طلای مردانه", 3],
  ["children", "طلای کودک", 5],
  ["lightweight", "طلای سبک و مینیمال", 10],
] as const;
export const collections = [
  [
    "emerald",
    "امضای زمرد",
    "Emerald Signature",
    0,
    "رنگ سبزِ عمیق، در کنار گرمای طلای زرد.",
  ],
  [
    "eternity",
    "ابدیت طلایی",
    "Golden Eternity",
    1,
    "حلقه‌هایی برای پیوندهایی که با گذر زمان معنا می‌گیرند.",
  ],
  [
    "royal",
    "عروس رویال",
    "Royal Bride",
    14,
    "درخشش هماهنگ برای روزی که به یاد می‌ماند.",
  ],
  [
    "everyday",
    "ظرافت روزمره",
    "Everyday Elegance",
    10,
    "فرم‌های نرم و وزن‌های سبک برای هر روز.",
  ],
  [
    "minimal",
    "طلای مینیمال",
    "Minimal Gold",
    3,
    "خطوط ساده با جزئیات حساب‌شده.",
  ],
  [
    "heritage",
    "میراث پارسی",
    "Persian Heritage",
    6,
    "فرم‌های آشنا با برداشتی امروزی.",
  ],
  [
    "moonlight",
    "مهتاب",
    "Moonlight",
    12,
    "سطوح روشن و جزئیاتی که با تغییر نور جان می‌گیرند.",
  ],
  [
    "love",
    "عشق طلایی",
    "Golden Love",
    7,
    "هدیه‌هایی برای لحظه‌هایی که ارزش به خاطر سپردن دارند.",
  ],
] as const;
const artwork = [
  [0, 2, 3, 99, 103, 107, 111, 24],
  [4, 5, 7, 64, 69, 71, 73, 79],
  [8, 9, 10, 82, 83, 86, 88, 89],
  [12, 13, 14, 15, 96, 98, 101, 102],
  [11, 19, 80, 81, 84, 85, 87, 90],
  [66, 67, 68, 72, 76, 93, 9, 80],
  [6, 65, 70, 73, 74, 75, 78, 79],
  [112, 113, 114, 115, 116, 117, 118, 119],
  [48, 49, 50, 51, 52, 53, 54, 55],
  [56, 57, 58, 59, 60, 61, 62, 63],
  [1, 120, 121, 122, 123, 124, 125, 126],
  [56, 57, 58, 59, 60, 61, 62, 63],
  [16, 18, 20, 21, 25, 26, 27, 28],
  [40, 41, 42, 43, 44, 45, 46, 47],
  [91, 92, 94, 95, 97, 100, 104, 105],
];
const names = [
  ["آوینا", "Avina"],
  ["مهتاب", "Mahtab"],
  ["آتریسا", "Atrisa"],
  ["روشنا", "Roshna"],
  ["آناهیتا", "Anahita"],
  ["پرنیان", "Parnian"],
  ["آذرین", "Azarin"],
  ["هیراد", "Hirad"],
];
export const styles = [
  "مینیمال",
  "کلاسیک",
  "مدرن",
  "سلطنتی",
  "ظریف",
  "نگین‌دار",
  "هندسی",
  "هنری",
];
export const metals = ["طلای زرد", "طلای سفید", "رزگلد"];
export const occasions = [
  "تولد",
  "سالگرد ازدواج",
  "روز مادر",
  "روز زن",
  "ولنتاین",
  "نامزدی",
  "ازدواج",
  "هدیه شخصی",
];
export const pieces = groups.flatMap(([group, label], gi) =>
  names.map(([name, en], i) => {
    const weight = Math.round((0.85 + (gi % 5) * 0.6 + i * 0.49) * 100) / 100;
    const collection = (i + gi * 2) % collections.length;
    const family = artwork[gi][i];
    return {
      id: group + "-" + en.toLowerCase(),
      name: label + " " + name,
      en: group + " " + en,
      group,
      label,
      art: "piece-" + family,
      collection: collections[collection][0],
      weight,
      karat: 18,
      material: "آلیاژ طلا",
      style: styles[(gi + i) % styles.length],
      metal: metals[i % metals.length],
      occasion: occasions[collection],
      stone: [0, 2, 5, 8, 12, 14, 99, 103, 107, 111].includes(family)
        ? "نگین تزئینی پیشنهادی"
        : "ساده",
      fee: 450000 + i * 70000,
      price: Math.round(weight * 7600000 + 450000 + i * 70000),
      related: names
        .filter((_, n) => n !== i)
        .slice(0, 3)
        .map(([, relatedName]) => group + "-" + relatedName.toLowerCase()),
      description:
        "طرح مفهومی " +
        name +
        " با حال‌وهوای " +
        styles[(gi + i) % styles.length] +
        " از کلکسیون " +
        collections[collection][1] +
        ". مشخصات برای مقایسه در ویترین آزمایشی ارائه شده‌اند.",
    };
  }),
);
export type Piece = (typeof pieces)[number];
export const pieceById = (id: string) =>
  pieces.find((piece) => piece.id === id);
export function normalize(value: string) {
  return value
    .normalize("NFKC")
    .replace(/ي|ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u200d\u0640\u064b-\u065f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
export const tools = [
  ["studio", "استودیوی سه‌بعدی", "نمای تعاملی جواهر و مطالعه فرم"],
  ["try-on", "پرو مجازی", "زیورآلات را روی تصویر خود امتحان کنید"],
  ["calculator", "محاسبه قیمت", "جزئیات یک قیمت نمونه را محاسبه کنید"],
  ["price-board", "تابلوی نرخ نمونه", "مقایسه نرخ‌های نمونه با واحد مشخص"],
  ["name-studio", "طراحی پلاک اسم", "پیش‌نمایش یک گردنبند شخصی"],
  ["bridal-studio", "استودیوی عروس", "ترکیبی هماهنگ برای روز عروسی بسازید"],
  ["gift", "انتخاب هدیه", "از مناسبت و بودجه به چند پیشنهاد برسید"],
  ["budget", "طلا با بودجه شما", "گزینه‌های نزدیک به بودجه را ببینید"],
  ["size", "راهنمای سایز", "قطر و محیط را به سایز تقریبی تبدیل کنید"],
  ["style", "آزمون سبک", "کلکسیون نزدیک به سلیقه خود را پیدا کنید"],
] as const;
