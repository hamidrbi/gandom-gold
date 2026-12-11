import sharp from "sharp";
import { join } from "node:path";
const inputs = process.argv[2];
if (!inputs)
  throw new Error(
    "Provide the local source folder containing the ImageGen artwork.",
  );
const ids = {
  extra: "ca2db936-d04e-487f-95eb-a1dd14cb6742",
  hero: "d9b3f8e1-65c4-4928-ba08-a92284f0a48d",
  editorial: "c4e3ed97-6237-4845-921f-f8d5eab7dae4",
  catalog: "e4f42aad-07a1-48e2-b25e-0c1eafeb536c",
  rings: "073ed54b-83e8-43a7-9239-544dee1fa9b3",
  names: "7f9cabdb-214d-48e8-8d4a-4fe407c1e845",
  bride: "409e0019-3415-4fcb-9332-a47ddc0458f2",
  neck: "45a2d69d-c3a5-4619-9834-f52bfb79c2b8",
  wrist: "d11d9a12-1f91-47ea-949c-a702a42aa7fe",
  ears: "71cc7098-f44b-46d6-8e60-809f24052b3a",
  tryOn: "4c7eaaea-34f0-461d-873f-8820d517bbdc",
  overlay: "ba07def5-80f1-4927-ba56-ffcff5b4089f",
};
const read = (key) => sharp(join(inputs, "exec-" + ids[key] + ".png"));
const out = (name) => join("public", "images", name + ".webp");
await Promise.all([
  read("hero")
    .resize({ width: 1536, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(out("hero")),
  read("hero")
    .resize({ width: 960 })
    .webp({ quality: 82 })
    .toFile(out("hero-small")),
  read("hero")
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .webp({ quality: 83 })
    .toFile(out("og")),
]);
async function grid(key, names, rows, cols) {
  const { width, height } = await read(key).metadata();
  await Promise.all(
    names.map(async (name, i) => {
      const left = Math.round(((i % cols) * width) / cols),
        top = Math.round((Math.floor(i / cols) * height) / rows);
      const w = Math.round((((i % cols) + 1) * width) / cols) - left,
        h = Math.round(((Math.floor(i / cols) + 1) * height) / rows) - top;
      const tile = await read(key)
        .extract({ left, top, width: w, height: h })
        .toBuffer();
      await sharp(tile).webp({ quality: 84 }).toFile(out(name));
      if (name.startsWith("piece-")) {
        const margin = Math.floor(Math.min(w, h) * 0.15);
        await sharp(tile)
          .extract({
            left: margin,
            top: margin,
            width: w - 2 * margin,
            height: h - 2 * margin,
          })
          .resize(w, h)
          .webp({ quality: 84 })
          .toFile(out(name + "-detail"));
      }
    }),
  );
}
await grid("editorial", ["editorial", "bridal"], 2, 1);
for (const [i, key] of [
  "catalog",
  "rings",
  "names",
  "bride",
  "neck",
  "wrist",
  "ears",
  "extra",
].entries()) {
  await grid(
    key,
    Array.from({ length: 16 }, (_, n) => "piece-" + (i * 16 + n)),
    4,
    4,
  );
}
await grid("tryOn", ["try-0", "try-1", "try-2", "try-3"], 2, 2);
await grid(
  "overlay",
  ["overlay-0", "overlay-1", "overlay-2", "overlay-3"],
  2,
  2,
);
