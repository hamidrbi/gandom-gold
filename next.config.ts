import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  distDir: process.env.NEXT_PUBLIC_BASE_PATH ? "export-preview" : ".next",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  devIndicators: false,
};
export default config;
