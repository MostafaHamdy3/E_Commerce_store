import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { type RootState } from "@/app/store";
import { type FirebaseUser } from "@/features/auth/services/auth";

interface AuthState {
  isAuthenticated: boolean;
  user: FirebaseUser | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<FirebaseUser>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const AuthReducer = authSlice.reducer;
