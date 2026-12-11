import React, { type JSX } from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";

import { scaleFont } from "@/shared/utils/Normalize";
import { isRTL } from "@/shared/i18n/I18nUtils";

interface ButtonProps {
  btnText: string;
  onPress: () => void;
  svgIcon?: JSX.Element;
  isLoading?: boolean;
  disabled?: boolean;
  isCancelBtn?: boolean;
}

export const Button = ({
  btnText,
  onPress,
  svgIcon,
  isLoading,
  disabled,
  isCancelBtn,
}: ButtonProps) => {
  const rtl = isRTL();

  return (
    <TouchableOpacity
      className={`h-[52px] flex-row items-center justify-center ${isCancelBtn ? "bg-borderColor" : "bg-primaryColor"} rounded-[12px] gap-[12px] px-8`}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {svgIcon && svgIcon}
      {isLoading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text
          className={`text-white text-center ${rtl ? "font-arMd" : "font-enMd"}`}
          style={styles.btnText}
        >
          {btnText}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnText: {
    fontSize: scaleFont(17),
  },
});
