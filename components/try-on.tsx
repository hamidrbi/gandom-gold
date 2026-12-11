"use client";
import { useEffect, useRef, useState } from "react";
import { image } from "../lib/catalog";
import { Select } from "./shop";
import { useHydrated } from "./use-hydrated";
const labels = [
  ["0", "انگشتر"],
  ["1", "گردنبند"],
  ["2", "دستبند"],
  ["3", "گوشواره"],
];
async function isSupportedImage(file: File) {
  if (file.size < 12 || file.size > 10 * 1024 * 1024) return false;
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const png = [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v);
  const jpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  const webp =
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return png || jpeg || webp;
}
export function TryOn() {
  const hydrated = useHydrated();
  const fileVersion = useRef(0);
  const [kind, setKind] = useState("0"),
    [personal, setPersonal] = useState<File | null>(null),
    [size, setSize] = useState(27),
    [angle, setAngle] = useState(0),
    [x, setX] = useState(50),
    [y, setY] = useState(53),
    [error, setError] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let live = true;
    const background = new Image(),
      overlay = new Image();
    const url = personal ? URL.createObjectURL(personal) : image("try-" + kind);
    function paint() {
      const ctx = canvas.current?.getContext("2d");
      if (!ctx || !live) return;
      ctx.fillStyle = "#e2d4c0";
      ctx.fillRect(0, 0, 640, 480);
      if (background.complete && background.naturalWidth) {
        const scale = Math.min(
          640 / background.naturalWidth,
          480 / background.naturalHeight,
        );
        const w = background.naturalWidth * scale,
          h = background.naturalHeight * scale;
        ctx.drawImage(background, (640 - w) / 2, (480 - h) / 2, w, h);
      }
      if (overlay.complete && overlay.naturalWidth) {
        const w = (640 * size) / 100,
          h = (w * overlay.naturalHeight) / overlay.naturalWidth;
        ctx.save();
        ctx.translate(x * 6.4, y * 4.8);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.drawImage(overlay, -w / 2, -h / 2, w, h);
        ctx.restore();
      }
    }
    background.onload = paint;
    overlay.onload = paint;
    background.onerror = () => {
      if (live) setError("تصویر قابل خواندن نیست.");
    };
    background.src = url;
    overlay.src = image("overlay-" + kind);
    return () => {
      live = false;
      if (personal) URL.revokeObjectURL(url);
    };
  }, [personal, kind, size, x, y, angle]);
  const pointers = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    setX(
      Math.round(
        Math.min(
          100,
          Math.max(0, ((e.clientX - bounds.left) / bounds.width) * 100),
        ),
      ),
    );
    setY(
      Math.round(
        Math.min(
          100,
          Math.max(0, ((e.clientY - bounds.top) / bounds.height) * 100),
        ),
      ),
    );
  };
  return (
    <div className="detail-grid">
      <div>
        <canvas
          className="try-board"
          ref={canvas}
          width="640"
          height="480"
          aria-label="پیش‌نمایش پرو دوبعدی"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            pointers(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) pointers(e);
          }}
        />
        <p className="spaced">
          برای جابه‌جایی، روی تصویر بکشید یا از کنترل‌های موقعیت استفاده کنید.
        </p>
      </div>
      <div className="panel">
        <div className="form-grid">
          <Select
            label="زیورآلات"
            value={kind}
            onChange={(v) => {
              setKind(v);
              setX(50);
              setY(53);
              setError("");
            }}
            options={labels}
            blank={false}
          />
          <label>
            تصویر شخصی
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              disabled={!hydrated}
              onChange={async (e) => {
                const input = e.currentTarget;
                const file = input.files?.[0];
                if (!file) return;
                const version = ++fileVersion.current;
                const supported = await isSupportedImage(file).catch(
                  () => false,
                );
                if (version !== fileVersion.current) return;
                if (!supported) {
                  setError("PNG، JPEG یا WebP تا ۱۰ مگابایت انتخاب کنید.");
                  input.value = "";
                  return;
                }
                setError("");
                setPersonal(file);
              }}
            />
          </label>
          {(
            [
              ["اندازه", size, setSize, 6, 90],
              ["زاویه", angle, setAngle, -180, 180],
              ["موقعیت افقی", x, setX, 0, 100],
              ["موقعیت عمودی", y, setY, 0, 100],
            ] as const
          ).map(([label, v, set, min, max]) => (
            <label key={label}>
              {label}
              <input
                type="range"
                min={min}
                max={max}
                value={v}
                onChange={(e) => set(Number(e.target.value))}
              />
            </label>
          ))}
        </div>
        <p className="spaced">
          پرو تصویری دوبعدی. تصویر شخصی در همین مرورگر پردازش می‌شود.
        </p>
        {error && <p role="alert">{error}</p>}
        <div className="button-row">
          <button
            className="button"
            onClick={() => {
              fileVersion.current++;
              setPersonal(null);
              setError("");
            }}
          >
            تصویر نمونه
          </button>
          <button
            className="button dark"
            onClick={() => {
              const link = document.createElement("a");
              const png = canvas.current?.toDataURL("image/png");
              if (!png) return;
              link.href = png;
              link.download = "gandom-try-on.png";
              link.click();
            }}
          >
            دریافت تصویر
          </button>
        </div>
      </div>
    </div>
  );
}
