import { makeProduct } from "../../test-utils/fixtures";

import { loadCart, saveCart } from "../Cart";
import { loadFavorites, saveFavorites } from "../Favorites";

// In-memory stand-in for the shared MMKV instance.
const mockStore = new Map<string, string>();
jest.mock("../../utils/storage", () => ({
  storage: {
    set: (key: string, value: string) => mockStore.set(key, value),
    getString: (key: string) => mockStore.get(key),
    delete: (key: string) => mockStore.delete(key),
  },
}));

describe("cart and favorites persistence", () => {
  beforeEach(() => mockStore.clear());

  it("round-trips the cart through storage", () => {
    const cart = [{ ...makeProduct({ id: 3 }), quantity: 2 }];
    saveCart(cart);

    expect(loadCart()).toEqual(cart);
  });

  it("round-trips favorites through storage", () => {
    const favorites = [makeProduct({ id: 4 })];
    saveFavorites(favorites);

    expect(loadFavorites()).toEqual(favorites);
  });

  it("returns an empty list when nothing is stored", () => {
    expect(loadCart()).toEqual([]);
    expect(loadFavorites()).toEqual([]);
  });

  it("falls back to an empty list when the stored JSON is corrupt", () => {
    mockStore.set("cart", "{not json");
    mockStore.set("favorites", "[");

    expect(loadCart()).toEqual([]);
    expect(loadFavorites()).toEqual([]);
  });
});
