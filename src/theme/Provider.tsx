import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { Appearance, View, type ViewProps } from "react-native";

import { ThemeContext, type ThemeMode, type ThemesVariables } from "./ThemeContext";
import { themes, themesVariables } from "./Index";
import { storage } from "../utils/storage";

type ThemeProps = ViewProps;

const THEME_KEY = "theme";
const FOLLOW_SYSTEM_KEY = "followSystemTheme";

const getDeviceTheme = (): ThemeMode =>
  Appearance.getColorScheme() === "light" ? "light" : "dark";

const isThemeMode = (value: unknown): value is ThemeMode => value === "light" || value === "dark";

/** Reads the saved theme choice synchronously (MMKV is sync), so the first render is correct. */
const readStoredTheme = (): { theme: ThemeMode; followSystemTheme: boolean } => {
  const followSystemTheme = storage.getBoolean(FOLLOW_SYSTEM_KEY) ?? true;
  const storedTheme = storage.getString(THEME_KEY);
  const theme = !followSystemTheme && isThemeMode(storedTheme) ? storedTheme : getDeviceTheme();
  return { theme, followSystemTheme };
};

const ThemeProvider = ({ children }: ThemeProps) => {
  const [initial] = useState(readStoredTheme);
  const [theme, setTheme] = useState<ThemeMode>(initial.theme);
  const [followSystemTheme, setFollowSystemTheme] = useState(initial.followSystemTheme);

  // Listen for system appearance changes
  useEffect(() => {
    if (!followSystemTheme) return;

    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      const newTheme = colorScheme === "light" ? "light" : "dark";
      setTheme(newTheme);
    });

    return () => subscription?.remove();
  }, [followSystemTheme]);

  const contextValue = useMemo(() => ({ theme }), [theme]);

  const getThemeColorHandler = useCallback(
    (colorKey: ThemesVariables) => themesVariables[theme][`--${colorKey}`],
    [theme],
  );

  const themeSwitchHandler = useCallback((newTheme: ThemeMode) => {
    setTheme(newTheme);
    setFollowSystemTheme(false);
    storage.set(THEME_KEY, newTheme);
    storage.set(FOLLOW_SYSTEM_KEY, false);
  }, []);

  const enableSystemTheme = useCallback(() => {
    setTheme(getDeviceTheme());
    setFollowSystemTheme(true);
    storage.set(FOLLOW_SYSTEM_KEY, true);
    storage.delete(THEME_KEY);
  }, []);

  return (
    <View style={themes[theme]} className="flex-1">
      <ThemeContext.Provider
        value={{
          theme: contextValue.theme,
          getThemeColor: getThemeColorHandler,
          switchTheme: themeSwitchHandler,
          enableSystemTheme,
          followSystemTheme,
        }}
      >
        {children}
      </ThemeContext.Provider>
    </View>
  );
};

export const ProviderTheme = memo(ThemeProvider);
