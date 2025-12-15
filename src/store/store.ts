import { configureStore } from "@reduxjs/toolkit";

import { AuthReducer } from "./authSlice";
import { networkReducer } from "./networkSlice";
import { favoritesReducer } from "./favoritesSlice";
import { cartReducer } from "./cartSlice";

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
