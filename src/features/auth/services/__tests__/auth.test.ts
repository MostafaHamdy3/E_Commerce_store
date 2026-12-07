import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../../../../../FirebaseConfig";
import { clearAuth, getAccessToken } from "../../../../shared/utils/storage";
import { login, restoreSession } from "../auth";

jest.mock("../../../../../FirebaseConfig", () => ({
  auth: { onAuthStateChanged: jest.fn() },
  db: {},
}));
jest.mock("../../../../shared/utils/storage", () => ({
  getAccessToken: jest.fn(),
  clearAuth: jest.fn(),
}));
jest.mock("firebase/firestore", () => ({ doc: jest.fn(), setDoc: jest.fn() }));
jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  updateProfile: jest.fn(),
}));

const signIn = jest.mocked(signInWithEmailAndPassword);
const onAuthStateChanged = jest.mocked(auth.onAuthStateChanged);
const storedToken = jest.mocked(getAccessToken);

/**
 * Makes Firebase report `user` (null = signed out) to the next auth-state listener.
 * Like the real SDK, it calls back asynchronously, after returning the unsubscribe function.
 */
const firebaseReports = (user: unknown) =>
  onAuthStateChanged.mockImplementation(((callback: (u: unknown) => void) => {
    queueMicrotask(() => callback(user));
    return jest.fn();
  }) as never);

const firebaseUser = {
  uid: "u1",
  email: "user@example.com",
  displayName: "User",
  getIdToken: () => Promise.resolve("fresh-token"),
};
const credentials = { email: "user@example.com", password: "secret1" };

describe("auth service: login", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // The service logs failures; keep test output clean.
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  it("returns the user and an ID token on success", async () => {
    signIn.mockResolvedValue({
      user: {
        uid: "u1",
        email: credentials.email,
        displayName: "User",
        getIdToken: () => Promise.resolve("id-token"),
      },
    } as never);

    await expect(login(credentials)).resolves.toEqual({
      user: { uid: "u1", email: credentials.email, displayName: "User" },
      accessToken: "id-token",
    });
  });

  it.each([
    ["auth/invalid-credential", "Invalid email or password"],
    ["auth/too-many-requests", "Too many attempts. Please try again later"],
  ])("maps the Firebase error %s to a friendly message", async (code, message) => {
    signIn.mockRejectedValue({ code, message: "raw firebase message" });

    await expect(login(credentials)).rejects.toThrow(message);
  });

  it("falls back to a generic message for unknown errors", async () => {
    signIn.mockRejectedValue({});

    await expect(login(credentials)).rejects.toThrow("Login failed");
  });
});

describe("auth service: restoreSession", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  it("does nothing without a stored token", async () => {
    storedToken.mockReturnValue(undefined);

    await expect(restoreSession()).resolves.toBeNull();
    expect(onAuthStateChanged).not.toHaveBeenCalled();
    expect(clearAuth).not.toHaveBeenCalled();
  });

  it("returns the session and keeps the token when Firebase still has the user", async () => {
    storedToken.mockReturnValue("stored-token");
    firebaseReports(firebaseUser);

    await expect(restoreSession()).resolves.toEqual({
      user: { uid: "u1", email: "user@example.com", displayName: "User" },
      accessToken: "fresh-token",
    });
    expect(clearAuth).not.toHaveBeenCalled();
  });

  it("clears the stale token when Firebase has no signed-in user", async () => {
    storedToken.mockReturnValue("stored-token");
    firebaseReports(null);

    await expect(restoreSession()).resolves.toBeNull();
    expect(clearAuth).toHaveBeenCalledTimes(1);
  });

  it("clears the token when the session can't be validated", async () => {
    storedToken.mockReturnValue("stored-token");
    firebaseReports({ ...firebaseUser, getIdToken: () => Promise.reject(new Error("offline")) });

    await expect(restoreSession()).resolves.toBeNull();
    expect(clearAuth).toHaveBeenCalledTimes(1);
  });

  it("clears the token when validation throws", async () => {
    storedToken.mockReturnValue("stored-token");
    onAuthStateChanged.mockImplementation(() => {
      throw new Error("auth unavailable");
    });

    await expect(restoreSession()).resolves.toBeNull();
    expect(clearAuth).toHaveBeenCalledTimes(1);
  });
});
