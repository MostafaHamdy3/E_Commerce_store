import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import ArrowBack from "@/assets/svgs/arrow-right.svg";
import { scaleFont } from "@/shared/utils/Normalize";
import { isRTL } from "@/shared/i18n/I18nUtils";
import { useTheme } from "@/shared/theme/ThemeContext";

type HeaderProps = {
  title: string;
  hideBack?: boolean;
};

const Header = ({ title, hideBack }: HeaderProps) => {
  const navigation = useNavigation();
  const { getThemeColor } = useTheme();

  const rtl = isRTL();

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View className="flex-row items-center gap-4 bg-bgContainer p-4 pt-16 shadow-md">
      {!hideBack && (
        <Pressable onPress={goBack}>
          <ArrowBack
            color={getThemeColor("mainColor")}
            style={{ transform: [{ rotate: rtl ? "0deg" : "180deg" }] }}
          />
        </Pressable>
      )}
      <Text className={`text-mainColor ${rtl ? "font-arB" : "font-enB"}`} style={styles.headerText}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headerText: {
    fontSize: scaleFont(18),
  },
});

export default Header;
