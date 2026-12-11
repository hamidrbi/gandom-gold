import { readdir, readFile, stat } from "node:fs/promises";
import { resolve, join } from "node:path";
const root = resolve(process.argv[2] || "out");
const base = process.argv[3] || "";
const pages = (await readdir(root, { recursive: true })).filter((file) =>
  file.endsWith(".html"),
);
const broken = [];
let references = 0;
const visited = new Map();
for (const page of pages) {
  const body = await readFile(join(root, page), "utf8");
  for (const match of body.matchAll(/(?:href|src)="(\/[^"/][^"]*)"/g)) {
    const url = match[1].split(/[?#]/)[0];
    if (base && !url.startsWith(base + "/")) {
      broken.push(page + " points outside base: " + url);
      continue;
    }
    const path = url.slice(base.length);
    references++;
    if (!visited.has(path)) {
      const target = resolve(root, "." + path);
      visited.set(
        path,
        await stat(target)
          .then(
            (s) =>
              s.isFile() ||
              stat(join(target, "index.html")).then((f) => f.isFile()),
          )
          .catch(() => false),
      );
    }
    if (!visited.get(path)) broken.push(page + ": " + url);
  }
}
console.log(
  JSON.stringify(
    {
      pages: pages.length,
      references,
      uniqueTargets: visited.size,
      broken: broken.slice(0, 20),
    },
    null,
    2,
  ),
);
process.exitCode = broken.length ? 1 : 0;
