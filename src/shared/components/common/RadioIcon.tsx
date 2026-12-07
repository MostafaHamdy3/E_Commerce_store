import { View } from "react-native";

type RadioIconProps = {
  active: boolean;
};

const RadioIcon = ({ active }: RadioIconProps) => {
  return (
    <View
      className={`w-7 h-7 rounded-full border-2 items-center justify-center ${active ? "border-primaryColor" : "border-placeholder"}`}
    >
      {active && <View className={"w-4 h-4 bg-primaryColor rounded-full"} />}
    </View>
  );
};

export default RadioIcon;
