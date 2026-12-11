"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { image, metals } from "../lib/catalog";
import { Select } from "./shop";

const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <p>در حال آماده‌سازی نمای تعاملی…</p>,
});
const models = [
  ["band", "انگشتر طلایی", "piece-3"],
  ["emerald", "انگشتر زمرد", "piece-0"],
  ["wedding", "حلقه ازدواج", "piece-1"],
  ["bracelet", "دستبند", "piece-8"],
  ["necklace", "گردنبند", "piece-5"],
  ["plate", "پلاک", "piece-6"],
];
export function Studio() {
  const [model, setModel] = useState("emerald"),
    [metal, setMetal] = useState("0"),
    [light, setLight] = useState("studio"),
    [background, setBackground] = useState("green"),
    [angle, setAngle] = useState("three"),
    [turn, setTurn] = useState(0),
    [enabled, setEnabled] = useState(false),
    [error, setError] = useState(""),
    [crop, setCrop] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  function enable() {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) {
        setError(
          "WebGL در این مرورگر در دسترس نیست. پیش‌نمایش تصویری فعال است.",
        );
        return;
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setError("");
      setEnabled(true);
    } catch {
      setError("پیش‌نمایش تصویری فعال است.");
    }
  }
  const item = models.find((v) => v[0] === model) || models[1];
  return (
    <>
      <div
        className="studio-preview"
        ref={preview}
        style={{
          background:
            background === "black"
              ? "#171715"
              : background === "warm"
                ? "#e4d7bf"
                : "#15291f",
        }}
      >
        {enabled ? (
          <Scene
            key={model + turn + angle}
            model={model}
            metal={metal}
            light={light}
            angle={angle}
            onUnavailable={() => {
              setError("رندر سه‌بعدی متوقف شد. پیش‌نمایش تصویری فعال است.");
              setEnabled(false);
            }}
          />
        ) : (
          <img
            src={image(item[2] + (crop ? "-detail" : ""))}
            alt={"پیش‌نمایش تصویری " + item[1]}
          />
        )}
      </div>
      <div className="button-row spaced">
        {enabled ? (
          <button className="button" onClick={() => setEnabled(false)}>
            نمای تصویری سبک
          </button>
        ) : (
          <button className="button dark" onClick={enable}>
            فعال‌سازی سه‌بعدی
          </button>
        )}
        <button
          className="button"
          onClick={() => {
            const node = preview.current;
            if (!node?.requestFullscreen) {
              setError("نمای تمام‌صفحه در این مرورگر در دسترس نیست.");
              return;
            }
            void node
              .requestFullscreen()
              .catch(() => setError("نمای تمام‌صفحه در دسترس نیست."));
          }}
        >
          تمام‌صفحه
        </button>
        {enabled ? (
          <button
            className="button"
            onClick={() => {
              setAngle("three");
              setTurn(turn + 1);
            }}
          >
            بازنشانی نما
          </button>
        ) : (
          <button
            className="button"
            aria-pressed={crop}
            onClick={() => setCrop(!crop)}
          >
            برش جزئیات
          </button>
        )}
      </div>
      <p className="inline-status" role="status">
        {error ||
          (enabled
            ? "با کشیدن، مدل را بچرخانید و با اسکرول یا دو انگشت بزرگ‌نمایی کنید."
            : "پیش‌نمایش تصویری · فعال‌سازی سه‌بعدی اختیاری است.")}
      </p>
      <div className="form-grid panel">
        <Select
          label="مدل مفهومی"
          value={model}
          onChange={setModel}
          options={models.map(([id, label]) => [id, label])}
          blank={false}
        />
        {enabled && (
          <>
            <Select
              label="رنگ فلز"
              value={metal}
              onChange={setMetal}
              options={metals.map((v, i) => [String(i), v])}
              blank={false}
            />
            <Select
              label="نورپردازی"
              value={light}
              onChange={setLight}
              options={[
                ["studio", "استودیو"],
                ["natural", "نور طبیعی"],
                ["gallery", "گالری"],
              ]}
              blank={false}
            />
            <Select
              label="پس‌زمینه"
              value={background}
              onChange={setBackground}
              options={[
                ["green", "سبز مخملی"],
                ["black", "مشکی"],
                ["warm", "عاجی"],
              ]}
              blank={false}
            />
            <Select
              label="زاویه دید"
              value={angle}
              onChange={setAngle}
              options={[
                ["three", "سه‌رخ"],
                ["front", "روبه‌رو"],
                ["top", "از بالا"],
              ]}
              blank={false}
            />
          </>
        )}
      </div>
    </>
  );
}
