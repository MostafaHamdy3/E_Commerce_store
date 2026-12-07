import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

import { useTheme } from "../../../shared/theme/ThemeContext";
import { isRTL } from "../../../shared/i18n/I18nUtils";
import Arrow from "../../../assets/svgs/arrow.svg";
import { scaleFont } from "../../../shared/utils/Normalize";
import SwitchToggle from "../../../shared/components/common/SwitchToggle";

type SettingCardProps = {
  leftText?: string;
  rightText?: string;
  SVGIcon: React.ReactNode;
  isSwitch?: boolean;
  switchValue?: boolean;
  onSwitchToggle?: (value: boolean) => void;
  onPress?: () => void;
};

const SettingCard = ({
  leftText,
  rightText,
  SVGIcon,
  isSwitch,
  switchValue,
  onSwitchToggle,
  onPress,
}: SettingCardProps) => {
  const { getThemeColor } = useTheme();
  const rtl = isRTL();

  return (
    <TouchableOpacity
      className={"flex-row justify-between py-5 px-4"}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={isSwitch}
    >
      <View className="flex-row items-center gap-3">
        {SVGIcon}
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={styles.mainText}
        >
          {rightText}
        </Text>
      </View>
      <View className="flex-row items-center gap-3">
        {isSwitch ? (
          <SwitchToggle isOn={switchValue ?? false} onToggle={onSwitchToggle ?? (() => {})} />
        ) : (
          <>
            <Text
              className={`text-secondaryColor ${rtl ? "font-arRg" : "font-enRg"}`}
              style={styles.valueText}
            >
              {leftText}
            </Text>
            <Arrow
              color={getThemeColor("secondaryColor")}
              style={rtl ? { transform: [{ rotate: "180deg" }] } : {}}
            />
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mainText: { fontSize: scaleFont(16) },
  valueText: { fontSize: scaleFont(14) },
});

export default SettingCard;
