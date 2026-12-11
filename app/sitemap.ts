import type { MetadataRoute } from "next";
import { generateStaticParams } from "./[...slug]/page";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://hamidrbi.github.io/gandom-gold/";
  return [
    { url: site },
    ...generateStaticParams().map(({ slug }) => ({
      url: site + slug.join("/") + "/",
    })),
  ];
}
