import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "*.js",
      "*.cjs",
      "*.mjs",
    ],
  },
  ...nextCoreWebVitals,
];

export default eslintConfig;
