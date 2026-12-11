import ar from "@/shared/i18n/ar.json";
import en from "@/shared/i18n/en.json";

type Tree = { [key: string]: string | Tree };

/** Flattens nested translation objects into dot-separated keys ("cart.title"). */
const flattenKeys = (tree: Tree, prefix = ""): string[] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string" ? [`${prefix}${key}`] : flattenKeys(value, `${prefix}${key}.`),
  );

describe("translations", () => {
  const enKeys = flattenKeys(en as Tree);
  const arKeys = flattenKeys(ar as Tree);

  it("has every English key in Arabic", () => {
    expect(enKeys.filter((key) => !arKeys.includes(key))).toEqual([]);
  });

  it("has every Arabic key in English", () => {
    expect(arKeys.filter((key) => !enKeys.includes(key))).toEqual([]);
  });

  it("has no empty strings", () => {
    const values = (tree: Tree): string[] =>
      Object.values(tree).flatMap((v) => (typeof v === "string" ? [v] : values(v)));

    expect([...values(en as Tree), ...values(ar as Tree)].filter((v) => !v.trim())).toEqual([]);
  });
});
