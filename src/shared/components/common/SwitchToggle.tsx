import React from "react";
import { StyleSheet } from "react-native";

import ToggleSwitch from "toggle-switch-react-native";

import { useTheme } from "@/shared/theme/ThemeContext";

type SwitchToggleProps = {
  isOn: boolean;
  onToggle: (value: boolean) => void;
};

const SwitchToggle = ({ isOn, onToggle }: SwitchToggleProps) => {
  const { getThemeColor } = useTheme();

  return (
    <ToggleSwitch
      isOn={isOn}
      onColor={getThemeColor("primaryColor")}
      offColor={getThemeColor("borderColor")}
      thumbOffStyle={styles.thumbStyle}
      thumbOnStyle={styles.thumbStyle}
      onToggle={onToggle}
    />
  );
};

const styles = StyleSheet.create({
  thumbStyle: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});

export default SwitchToggle;
