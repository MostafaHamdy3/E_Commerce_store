import React, { type JSX, useState } from "react";
import {
  TextInput,
  View,
  type KeyboardTypeOptions,
  TouchableOpacity,
  StyleSheet,
  type TextInputProps,
} from "react-native";

import { useTheme } from "../../theme/ThemeContext";
import { scaleFont } from "../../utils/Normalize";
import Visible from "../../../assets/svgs/visible.svg";
import UnVisible from "../../../assets/svgs/unVisible.svg";
import { isRTL } from "../../i18n/I18nUtils";

type inputIconProps = {
  escortSvg: JSX.Element;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  value: string;
  onChangeText: (text: string) => void;
  onBlur: NonNullable<TextInputProps["onBlur"]>;
  secureTextEntry?: boolean;
};

const InputIcon = ({
  escortSvg,
  placeholder,
  keyboardType,
  value,
  onChangeText,
  onBlur,
  secureTextEntry,
}: inputIconProps) => {
  const { getThemeColor } = useTheme();

  const [isSecure, setIsSecure] = useState<boolean>(true);

  const rtl = isRTL();

  const onToggleSecure = () => {
    setIsSecure(!isSecure);
  };

  return (
    <View className="flex-row items-center justify-between bg-bgContainer border border-borderColor pl-4 pr-12 py-3 mt-3 rounded-[12px]">
      <View className="flex-row self-start items-center gap-2">
        {escortSvg}
        <TextInput
          className={`flex-1 text-mainColor py-[6px] ${rtl ? "font-arMd" : "font-enMd"} ${rtl ? "text-right" : "text-left"}`}
          style={styles.inputText}
          placeholder={placeholder}
          placeholderTextColor={getThemeColor("placeholder")}
          keyboardType={keyboardType}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          secureTextEntry={secureTextEntry && isSecure}
          onBlur={onBlur}
        />
      </View>
      {secureTextEntry && (
        <TouchableOpacity onPress={onToggleSecure}>
          {isSecure ? (
            <UnVisible color={getThemeColor("placeholder")} />
          ) : (
            <Visible color={getThemeColor("primaryColor")} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputText: { fontSize: scaleFont(14) },
});

export default InputIcon;
