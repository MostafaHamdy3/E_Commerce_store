import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { useTheme } from "../theme/ThemeContext";

interface HeaderConfig {
  title: string;
}

export const useHeaderConfig = ({ title }: HeaderConfig) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { getThemeColor } = useTheme();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title,
      headerStyle: {
        backgroundColor: getThemeColor("bgScreen"),
      },
      headerTintColor: getThemeColor("mainColor"),
      headerTitleStyle: {
        fontWeight: "bold",
      },
    });
  }, [navigation, title, getThemeColor]);
};
