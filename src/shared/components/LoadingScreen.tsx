import React, { memo } from "react";
import { ActivityIndicator, View } from "react-native";
import { useTheme } from "@/shared/theme/ThemeContext";

const LoadingScreen = () => {
  const { getThemeColor } = useTheme();

  return (
    <View className="flex-1 justify-center items-center bg-bgScreen">
      <ActivityIndicator size="large" color={getThemeColor("primaryColor")} />
    </View>
  );
};

export default memo(LoadingScreen);
