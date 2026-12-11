import { makeProduct } from "@/shared/test-utils/fixtures";

import { saveFavorites } from "@/features/favorites/services/Favorites";
import {
  addToFavorites,
  favoritesReducer,
  removeFromFavorites,
  toggleFavorite,
} from "@/features/favorites/store/favoritesSlice";

jest.mock("@/features/favorites/services/Favorites", () => ({
  loadFavorites: jest.fn(() => []),
  saveFavorites: jest.fn(),
}));

describe("favoritesSlice", () => {
  beforeEach(() => jest.clearAllMocks());

  it("adds a product once and ignores duplicates", () => {
    const product = makeProduct({ id: 7 });
    const once = favoritesReducer({ items: [] }, addToFavorites(product));
    const twice = favoritesReducer(once, addToFavorites(product));

    expect(twice.items).toEqual([product]);
    expect(saveFavorites).toHaveBeenCalledTimes(1);
  });

  it("removes a product by id", () => {
    const state = favoritesReducer({ items: [makeProduct({ id: 7 })] }, removeFromFavorites(7));

    expect(state.items).toEqual([]);
    expect(saveFavorites).toHaveBeenCalledWith([]);
  });

  it("toggles a product in and out of favorites", () => {
    const product = makeProduct({ id: 7 });
    const added = favoritesReducer({ items: [] }, toggleFavorite(product));
    const removed = favoritesReducer(added, toggleFavorite(product));

    expect(added.items).toEqual([product]);
    expect(removed.items).toEqual([]);
  });
});
