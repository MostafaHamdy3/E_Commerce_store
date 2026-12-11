import { useCallback, useMemo, useState, type ReactNode } from "react";
import { colorScheme, useColorScheme } from "nativewind";

import { ThemeContext, type ThemeMode, type ThemesVariables } from "./ThemeContext";
import { themesVariables } from "./Index";
import { storage } from "@/shared/utils/storage";

type ThemeProps = { children: ReactNode };

const THEME_KEY = "theme";
const FOLLOW_SYSTEM_KEY = "followSystemTheme";

const isThemeMode = (value: unknown): value is ThemeMode => value === "light" || value === "dark";

const applyStoredTheme = (): boolean => {
  const storedTheme = storage.getString(THEME_KEY);
  const followSystemTheme =
    (storage.getBoolean(FOLLOW_SYSTEM_KEY) ?? true) || !isThemeMode(storedTheme);
  colorScheme.set(followSystemTheme ? "system" : (storedTheme as ThemeMode));
  return followSystemTheme;
};

export const ProviderTheme = ({ children }: ThemeProps) => {
  const [followSystemTheme, setFollowSystemTheme] = useState(applyStoredTheme);
  const { colorScheme: activeScheme } = useColorScheme();
  const theme: ThemeMode = activeScheme === "dark" ? "dark" : "light";

  const getThemeColor = useCallback(
    (colorKey: ThemesVariables) => themesVariables[theme][`--${colorKey}`],
    [theme],
  );

  const switchTheme = useCallback((newTheme: ThemeMode) => {
    storage.set(THEME_KEY, newTheme);
    storage.set(FOLLOW_SYSTEM_KEY, false);
    setFollowSystemTheme(false);
    colorScheme.set(newTheme);
  }, []);

  const enableSystemTheme = useCallback(() => {
    storage.set(FOLLOW_SYSTEM_KEY, true);
    storage.delete(THEME_KEY);
    setFollowSystemTheme(true);
    colorScheme.set("system");
  }, []);

  const contextValue = useMemo(
    () => ({ theme, getThemeColor, switchTheme, enableSystemTheme, followSystemTheme }),
    [theme, getThemeColor, switchTheme, enableSystemTheme, followSystemTheme],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};
