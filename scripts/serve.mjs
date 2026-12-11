import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
const root = resolve(process.argv[2] || "out");
const base = process.argv[4] || "";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};
createServer((req, res) => {
  let file,
    status = 200;
  try {
    const url = decodeURIComponent(
      new URL(req.url, "http://127.0.0.1").pathname,
    );
    if (base && !url.startsWith(base + "/")) throw new Error("outside base");
    file = resolve(root, "." + url.slice(base.length));
    if (file !== root && !file.startsWith(root + sep))
      throw new Error("outside root");
    if (statSync(file).isDirectory()) file = resolve(file, "index.html");
    if (!statSync(file).isFile()) throw new Error("not a file");
  } catch {
    file = resolve(root, "404.html");
    status = 404;
  }
  res.writeHead(status, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  createReadStream(file)
    .on("error", () => res.end())
    .pipe(res);
}).listen(Number(process.argv[3] || 3177), "127.0.0.1", () =>
  console.log("Preview running"),
);
