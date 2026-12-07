import React from "react";
import { useSelector } from "react-redux";

import DarkMode from "../../../assets/svgs/sun-moon.svg";
import i18n from "../../../shared/i18n/i18n";
import { useTheme } from "../../../shared/theme/ThemeContext";
import { selectAuth } from "../../auth/store/authSlice";
import { updateThemePreference } from "../services/userPreferences";
import SettingCard from "./SettingCard";

const ChangeTheme = () => {
  const { theme, switchTheme } = useTheme();
  const { user } = useSelector(selectAuth);

  const handleThemeToggle = async (value: boolean) => {
    const newTheme = value ? "dark" : "light";
    switchTheme(newTheme);

    // Update theme preference in Firestore
    if (user?.uid) {
      try {
        await updateThemePreference(user.uid, newTheme);
      } catch (error) {
        console.error("Error updating theme preference:", error);
      }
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
