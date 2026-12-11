import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/cormorant-garamond/500.css";
import "./style.css";
import { Shell } from "../components/shell";
import { base } from "../lib/catalog";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamidrbi.github.io"),
  title: {
    default: "گالری طلا و جواهر گندم | شاهرود",
    template: "%s | گالری گندم",
  },
  description:
    "ویترین مفهومی گالری طلا و جواهر گندم در شاهرود. کشف کلکسیون‌ها، استودیو و راهنمای انتخاب طلا.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "گالری طلا و جواهر گندم",
    images: [base + "/images/og.webp"],
  },
  icons: { icon: base + "/mark.svg" },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
