import { RefreshControl, type RefreshControlProps } from "react-native";

import { useTheme } from "@/shared/theme/ThemeContext";

const ThemedRefreshControl = (props: RefreshControlProps) => {
  const { getThemeColor } = useTheme();
  const primaryColor = getThemeColor("primaryColor");

  return <RefreshControl colors={[primaryColor]} tintColor={primaryColor} {...props} />;
};

export default ThemedRefreshControl;
