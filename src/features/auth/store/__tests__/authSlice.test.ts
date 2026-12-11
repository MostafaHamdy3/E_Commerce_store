import {
  AuthReducer,
  loginSuccess,
  logout,
  selectIsAuthenticated,
  selectUser,
} from "@/features/auth/store/authSlice";
import type { RootState } from "@/app/store";

jest.mock("@/features/cart/services/Cart", () => ({ loadCart: () => [], saveCart: jest.fn() }));
jest.mock("@/features/favorites/services/Favorites", () => ({
  loadFavorites: () => [],
  saveFavorites: jest.fn(),
}));

const user = { uid: "u1", email: "user@example.com", displayName: "User" };

describe("authSlice", () => {
  it("is signed out by default", () => {
    expect(AuthReducer(undefined, { type: "@@INIT" })).toEqual({
      isAuthenticated: false,
      user: null,
    });
  });

  it("stores the user on login and clears it on logout", () => {
    const signedIn = AuthReducer(undefined, loginSuccess(user));
    expect(signedIn).toEqual({ isAuthenticated: true, user });

    expect(AuthReducer(signedIn, logout())).toEqual({ isAuthenticated: false, user: null });
  });

  it("selects the narrow auth fields", () => {
    const state = { auth: { isAuthenticated: true, user } } as RootState;

    expect(selectUser(state)).toBe(user);
    expect(selectIsAuthenticated(state)).toBe(true);
  });
});
