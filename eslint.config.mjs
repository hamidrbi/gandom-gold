import config from "eslint-config-next/core-web-vitals";
const rules = [
  ...config,
  {
    ignores: ["out/**", "export-preview/**", "qa/**", "next-env.d.ts"],
    rules: { "@next/next/no-img-element": "off" },
  },
];
export default rules;
