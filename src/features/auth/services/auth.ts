import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  type User,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../../../../FirebaseConfig";
import { clearAuth, getAccessToken } from "../../../shared/utils/storage";

export interface AuthCredentials {
  fullName?: string;
  email: string;
  password: string;
}

export interface FirebaseUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface AuthResponse {
  user: FirebaseUser;
  accessToken: string;
}

// Helper function to extract user data from Firebase User
const extractUserData = (user: User): FirebaseUser => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
});

// Helper function to create auth response
const createAuthResponse = async (user: User): Promise<AuthResponse> => {
  const token = await user.getIdToken();
  return {
    user: extractUserData(user),
    accessToken: token,
  };
};

// Firebase error code to user-friendly message mapping
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-email": "Invalid email address",
  "auth/user-disabled": "This account has been disabled",
  "auth/user-not-found": "No account found with this email",
  "auth/wrong-password": "Incorrect password",
  "auth/invalid-credential": "Invalid email or password",
  "auth/email-already-in-use": "This email is already registered",
  "auth/weak-password": "Password is too weak. Use at least 6 characters",
  "auth/operation-not-allowed": "This operation is not allowed",
  "auth/too-many-requests": "Too many attempts. Please try again later",
};

const getAuthErrorMessage = (error: unknown, fallback: string): string => {
  if (typeof error !== "object" || error === null) return fallback;

  const { code, message } = error as { code?: unknown; message?: unknown };
  if (typeof code === "string" && AUTH_ERROR_MESSAGES[code]) return AUTH_ERROR_MESSAGES[code];
  if (typeof message === "string" && message) return message;
  return fallback;
};

export const login = async (credentials: AuthCredentials): Promise<AuthResponse> => {
  try {
    const { user } = await signInWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password,
    );
    return createAuthResponse(user);
  } catch (error) {
    console.error("Login service error:", error);
    throw new Error(getAuthErrorMessage(error, "Login failed"));
  }
};

export const signup = async (credentials: AuthCredentials): Promise<AuthResponse> => {
  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password,
    );

    // Update user profile with display name
    if (credentials.fullName) {
      await updateProfile(user, {
        displayName: credentials.fullName,
      });
    }

    // Store user data in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: credentials.email,
      fullName: credentials.fullName || null,
      createdAt: new Date().toISOString(),
    });

    return createAuthResponse(user);
  } catch (error) {
    console.error("Signup service error:", error);
    throw new Error(getAuthErrorMessage(error, "Signup failed"));
  }
};

export const validateSession = async (): Promise<AuthResponse | null> => {
  return new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      unsubscribe();
      if (!user) {
        resolve(null);
      } else {
        try {
          const response = await createAuthResponse(user);
          resolve(response);
        } catch (error) {
          console.error("Error creating auth response:", error);
          resolve(null);
        }
      }
    });
  });
};

/**
 * Restores the signed-in user on app start. Returns null when there is no stored token or the
 * Firebase session is gone, and clears the stored token in that case so a stale token can't
 * trigger the app lock for a signed-out user.
 */
export const restoreSession = async (): Promise<AuthResponse | null> => {
  if (!getAccessToken()) return null;

  try {
    const session = await validateSession();
    if (!session) clearAuth();
    return session;
  } catch (error) {
    console.error("Session validation failed:", error);
    clearAuth();
    return null;
  }
};
