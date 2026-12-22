import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Only foundations may touch HTML and styles. Everything else composes them.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/foundations/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/link",
              message: "Use TextLink, NavLink or WordmarkLink from foundations.",
            },
            {
              name: "next/image",
              message: "Use Photo from foundations.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.type='JSXIdentifier'][name.name=/^[a-z]/]",
          message:
            "Use a component from src/components/foundations/ instead of a raw HTML element.",
        },
        {
          selector: "JSXAttribute[name.name=/^(className|style)$/]",
          message: "Styles belong in src/components/foundations/. Add a prop or variant there.",
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
]);

export default eslintConfig;
