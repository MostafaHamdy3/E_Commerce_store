import { themesVariables } from "@/shared/theme/Index";

// Typed locally: the app's tsconfig doesn't include Node types. Jest runs from the project root.
const { readFileSync } = jest.requireActual<{
  readFileSync: (path: string, encoding: "utf8") => string;
}>("fs");

/** Reads `--name: value;` declarations from the first block matching `selector {`. */
const readCssBlock = (css: string, selector: string): Record<string, string> => {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`Missing "${selector}" block in global.css`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.trim().toLowerCase(),
    ]),
  );
};

// Prettier lowercases hex colors in CSS, so compare case-insensitively.
const lowercaseValues = (tokens: Record<string, string>) =>
  Object.fromEntries(Object.entries(tokens).map(([name, value]) => [name, value.toLowerCase()]));

describe("theme tokens", () => {
  const css = readFileSync("global.css", "utf8");

  it("light values in global.css match themesVariables.light", () => {
    expect(readCssBlock(css, "\n:root")).toEqual(lowercaseValues(themesVariables.light));
  });

  it("dark values in global.css match themesVariables.dark", () => {
    expect(readCssBlock(css, ".dark:root")).toEqual(lowercaseValues(themesVariables.dark));
  });
});
