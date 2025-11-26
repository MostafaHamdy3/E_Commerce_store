import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const AuthKeys = {
  ACCESS_TOKEN: "access_token",
} as const;

export const setAccessToken = (token: string): void => {
  storage.set(AuthKeys.ACCESS_TOKEN, token);
};

export const getAccessToken = (): string | undefined => {
  return storage.getString(AuthKeys.ACCESS_TOKEN);
};

export const clearAuth = (): void => {
  storage.delete(AuthKeys.ACCESS_TOKEN);
};
