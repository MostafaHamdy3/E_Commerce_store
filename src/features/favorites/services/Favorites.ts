import { storage } from "../../../shared/utils/storage";
import { type Product } from "../../products/services/products";

const FAVORITES_KEY = "favorites";

export const saveFavorites = (favorites: Product[]): void => {
  storage.set(FAVORITES_KEY, JSON.stringify(favorites));
};

export const loadFavorites = (): Product[] => {
  try {
    const stored = storage.getString(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};
