import { memo, type ComponentType } from "react";
import type { SvgProps } from "react-native-svg";

import { useTheme } from "@/shared/theme/ThemeContext";
import type { ThemesVariables } from "@/shared/theme/ThemeContext";

type ThemedIconProps = Omit<SvgProps, "color" | "fill"> & {
  Icon: ComponentType<SvgProps>;
  color: ThemesVariables;
  filled?: boolean;
};

const ThemedIcon = ({ Icon, color, filled = false, ...svgProps }: ThemedIconProps) => {
  const { getThemeColor } = useTheme();
  const themeColor = getThemeColor(color);

  return filled ? (
    <Icon {...svgProps} color={themeColor} fill={themeColor} />
  ) : (
    <Icon {...svgProps} color={themeColor} />
  );
};

export default memo(ThemedIcon);
