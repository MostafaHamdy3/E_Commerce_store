import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../FirebaseConfig";

export interface UserPreferences {
  language: string;
  theme: "light" | "dark";
  updatedAt: string;
}

/**
 * Load user preferences from Firestore
 * If no preferences exist, returns null
 */
export const loadUserPreferences = async (
  userId: string
): Promise<UserPreferences | null> => {
  try {
    const userRef = doc(db, "users", userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        language: data.language || "en",
        theme: data.theme || "light",
        updatedAt: data.updatedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch (error) {
    console.error("Error loading user preferences:", error);
    return null;
  }
};

/**
 * Update language preference in Firestore
 */
export const updateLanguagePreference = async (
  userId: string,
  language: string
): Promise<void> => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      language,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error updating language preference:", error);
    throw error;
  }
};

/**
 * Update theme preference in Firestore
 */
export const updateThemePreference = async (
  userId: string,
  theme: "light" | "dark"
): Promise<void> => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      theme,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error updating theme preference:", error);
    throw error;
  }
};

/**
 * Clear user preferences from local storage (called on logout)
 */
export const clearLocalPreferences = (): void => {
  try {
    const storage = new (require("react-native-mmkv").MMKV)();
    storage.delete("userTheme");
    storage.delete("userLanguage");
  } catch (error) {
    console.error("Error clearing local preferences:", error);
  }
};
