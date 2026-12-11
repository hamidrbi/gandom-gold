import config from "eslint-config-next/core-web-vitals";
import { globalIgnores } from "eslint/config";

const rules = [
  globalIgnores(["export-preview/**", "out/**", "qa/**", "test-results/**"]),
  ...config,
  { rules: { "@next/next/no-img-element": "off" } },
];

export default rules;