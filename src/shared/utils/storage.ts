import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const AuthKeys = {
  ACCESS_TOKEN: "access_token",
  USER_ID: "user_id",
} as const;

export const setAccessToken = (token: string): void => {
  storage.set(AuthKeys.ACCESS_TOKEN, token);
};

export const getAccessToken = (): string | undefined => {
  return storage.getString(AuthKeys.ACCESS_TOKEN);
};

export const setUserId = (userId: string): void => {
  storage.set(AuthKeys.USER_ID, userId);
};

export const getUserId = (): string | undefined => {
  return storage.getString(AuthKeys.USER_ID);
};

export const clearAuth = (): void => {
  storage.delete(AuthKeys.ACCESS_TOKEN);
  storage.delete(AuthKeys.USER_ID);
};
