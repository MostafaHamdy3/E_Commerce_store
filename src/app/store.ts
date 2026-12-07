import { configureStore } from "@reduxjs/toolkit";

import { AuthReducer } from "../features/auth/store/authSlice";
import { networkReducer } from "../features/network/store/networkSlice";
import { favoritesReducer } from "../features/favorites/store/favoritesSlice";
import { cartReducer } from "../features/cart/store/cartSlice";

export const store = configureStore({
  reducer: {
    auth: AuthReducer,
    network: networkReducer,
    favorites: favoritesReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
