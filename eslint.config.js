// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const prettierConfig = require("eslint-config-prettier/flat");

module.exports = defineConfig([
  expoConfig,
  // Must come after other configs: turns off rules that conflict with Prettier.
  prettierConfig,
  {
    ignores: ["dist/*", "android/*", "ios/*", ".expo/*", "coverage/*", "node_modules/*"],
  },
  {
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      // False positives for libraries whose default export is a configured instance
      // (axios.create, i18next.use): those calls are the intended API.
      "import/no-named-as-default-member": "off",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": ["warn", { fixStyle: "inline-type-imports" }],
    },
  },
  {
    files: ["**/__tests__/**", "**/*.test.{ts,tsx}", "__mocks__/**", "jest.setup.js"],
    languageOptions: { globals: { jest: "readonly" } },
  },
]);
