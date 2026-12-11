import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, sep } from "node:path";

const root = resolve("export-preview");
const site = new URL(
  process.env.QA_SITE || "https://hamidrbi.github.io/gandom-gold/",
);
const xml = await fetch(new URL("sitemap.xml", site)).then(async (r) => {
  if (!r.ok) throw new Error("Sitemap HTTP " + r.status);
  return r.text();
});
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/gs)].map(
  ([, u]) => new URL(u.trim()).pathname,
);
if (paths.length !== 184 || new Set(paths).size !== 184)
  throw new Error("Unexpected route count");
const assets = (await readdir(root, { recursive: true })).filter(
  (p) =>
    /\.(webp|svg|woff2?|ttf|css|js|json|glb|gltf|hdr|ico|txt)$/i.test(p) &&
    !p.includes("__next") &&
    !p.endsWith("index.txt") &&
    !p.includes(".well-known"),
);
const jobs = [
  ...paths.map((path) => ({ url: new URL(path, site), route: true })),
  ...assets.map((file) => ({
    url: new URL(file.split(sep).map(encodeURIComponent).join("/"), site),
    file,
  })),
];
const results = new Array(jobs.length);
let cursor = 0;
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
await Promise.all(
  Array.from({ length: 10 }, async () => {
    while (cursor < jobs.length) {
      const i = cursor++;
      const { url, file, route } = jobs[i];
      try {
        const r = await fetch(url, {
          signal: AbortSignal.timeout(20000),
          redirect: "error",
        });
        if (!r.ok) throw new Error("HTTP " + r.status);
        const bytes = Buffer.from(await r.arrayBuffer());
        if (route) {
          const html = bytes.toString("utf8");
          if (
            !html.includes("<h1") ||
            !/<meta name="robots" content="[^"]*noindex/.test(html)
          )
            throw new Error("Missing heading or noindex");
          if (
            url.pathname.includes("/product/") &&
            !html.includes("محصول مفهومی دمو")
          )
            throw new Error("Missing product demo label");
        } else if (hash(bytes) !== hash(await readFile(resolve(root, file))))
          throw new Error("Asset differs from local build");
        results[i] = {
          path: url.pathname,
          status: r.status,
          bytes: bytes.length,
        };
      } catch (error) {
        results[i] = { path: url.pathname, error: error.message };
      }
    }
  }),
);
const errors = results.filter((r) => r.error);
console.log(
  JSON.stringify(
    {
      origin: site.href,
      routes: paths.length,
      assets: assets.length,
      errors,
      checks: results,
    },
    null,
    2,
  ),
);
process.exitCode = errors.length ? 1 : 0;
