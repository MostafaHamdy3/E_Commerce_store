import React from "react";
import { useSelector } from "react-redux";

import DarkMode from "@/assets/svgs/sun-moon.svg";
import i18n from "@/shared/i18n/i18n";
import { useTheme } from "@/shared/theme/ThemeContext";
import { selectUser } from "@/features/auth/store/authSlice";
import { updateThemePreference } from "@/features/profile/services/userPreferences";
import SettingCard from "./SettingCard";

const ChangeTheme = () => {
  const { theme, switchTheme } = useTheme();
  const user = useSelector(selectUser);

  const handleThemeToggle = (value: boolean) => {
    const newTheme = value ? "dark" : "light";
    switchTheme(newTheme);

    if (user?.uid) {
      updateThemePreference(user.uid, newTheme).catch((error: unknown) => {
        console.error("Error updating theme preference:", error);
      });
    }
  };

  return (
    <SettingCard
      leftText="Standard"
      rightText={i18n.t("settings.darkMode")}
      SVGIcon={<DarkMode width={24} height={24} />}
      isSwitch={true}
      switchValue={theme === "dark"}
      onSwitchToggle={handleThemeToggle}
    />
  );
};

export default ChangeTheme;
