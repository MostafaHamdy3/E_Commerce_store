import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import i18n from "../../locales/i18n";
import FavoriteIcon from "../../assets/svgs/favorite.svg";
import Arrow from "../../assets/svgs/arrow.svg";
import { isRTL } from "../../utils/I18nUtils";
import { scaleFont } from "../../utils/Normalize";
import { useTheme } from "../../theme/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { type NativeStackNavigationProp } from "@react-navigation/native-stack";
import { type RootStackParamList } from "../../types/navigation";

type FavoriteCardNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FavoriteCard = () => {
  const navigation = useNavigation<FavoriteCardNavigationProp>();
  const { getThemeColor } = useTheme();

  const rtl = isRTL();

  const moveToFavorites = () => {
    navigation.navigate("Favorites");
  };

  return (
    <TouchableOpacity
      className="flex-row justify-between items-center bg-bgContainer px-4 py-6 my-4 rounded-2xl"
      onPress={moveToFavorites}
      activeOpacity={0.8}
    >
      <View className="flex-row items-center gap-3">
        <FavoriteIcon color={getThemeColor("mainColor")} />
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={styles.favText}
        >
          {i18n.t("settings.favorites")}
        </Text>
      </View>
      <Arrow
        color={getThemeColor("mainColor")}
        style={{ transform: [{ rotate: rtl ? "180deg" : "0deg" }] }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  favText: {
    fontSize: scaleFont(16),
  },
});

export default FavoriteCard;
