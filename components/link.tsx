import type { ComponentProps } from "react";
import { base } from "../lib/catalog";

export default function Link({
  href,
  ...attributes
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const url =
    href.startsWith("/") && !href.startsWith("//") ? base + href : href;
  return <a href={url} {...attributes} />;
}
