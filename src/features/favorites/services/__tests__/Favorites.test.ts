import { makeProduct } from "@/shared/test-utils/fixtures";

import { loadFavorites, saveFavorites } from "@/features/favorites/services/Favorites";

// In-memory stand-in for the shared MMKV instance.
const mockStore = new Map<string, string>();
jest.mock("@/shared/utils/storage", () => ({
  storage: {
    set: (key: string, value: string) => mockStore.set(key, value),
    getString: (key: string) => mockStore.get(key),
    delete: (key: string) => mockStore.delete(key),
  },
}));

describe("favorites persistence", () => {
  beforeEach(() => mockStore.clear());

  it("round-trips favorites through storage", () => {
    const value = [makeProduct({ id: 4 })];
    saveFavorites(value);

    expect(loadFavorites()).toEqual(value);
  });

  it("returns an empty list when nothing is stored", () => {
    expect(loadFavorites()).toEqual([]);
  });

  it("falls back to an empty list when the stored JSON is corrupt", () => {
    mockStore.set("favorites", "[");

    expect(loadFavorites()).toEqual([]);
  });
});
