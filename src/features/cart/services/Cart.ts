import { type CartItem } from "@/features/cart/store/cartSlice";
import { storage } from "@/shared/utils/storage";

const CART_KEY = "cart";

export const saveCart = (cart: CartItem[]): void => {
  storage.set(CART_KEY, JSON.stringify(cart));
};

export const loadCart = (): CartItem[] => {
  try {
    const stored = storage.getString(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};
