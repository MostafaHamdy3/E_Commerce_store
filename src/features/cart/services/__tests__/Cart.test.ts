import { makeProduct } from "@/shared/test-utils/fixtures";

import { loadCart, saveCart } from "@/features/cart/services/Cart";

// In-memory stand-in for the shared MMKV instance.
const mockStore = new Map<string, string>();
jest.mock("@/shared/utils/storage", () => ({
  storage: {
    set: (key: string, value: string) => mockStore.set(key, value),
    getString: (key: string) => mockStore.get(key),
    delete: (key: string) => mockStore.delete(key),
  },
}));

describe("cart persistence", () => {
  beforeEach(() => mockStore.clear());

  it("round-trips the cart through storage", () => {
    const value = [{ ...makeProduct({ id: 3 }), quantity: 2 }];
    saveCart(value);

    expect(loadCart()).toEqual(value);
  });

  it("returns an empty list when nothing is stored", () => {
    expect(loadCart()).toEqual([]);
  });

  it("falls back to an empty list when the stored JSON is corrupt", () => {
    mockStore.set("cart", "{not json");

    expect(loadCart()).toEqual([]);
  });
});
