import type { Product } from "../../features/products/services/products";

/** Builds a minimal Product for tests; override only the fields a test cares about. */
export const makeProduct = (overrides: Partial<Product> = {}): Product =>
  ({
    id: 1,
    title: "Item",
    price: 100,
    category: "beauty",
    ...overrides,
  }) as Product;
