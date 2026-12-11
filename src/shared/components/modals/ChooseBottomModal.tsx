import { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Modal,
  Animated,
  TouchableWithoutFeedback,
  Text,
  StyleSheet,
} from "react-native";

import Close from "@/assets/svgs/close.svg";
import { isRTL } from "@/shared/i18n/I18nUtils";
import { useTheme } from "@/shared/theme/ThemeContext";
import { useModalAnimation } from "@/shared/hooks/useModalAnimation";
import RadioIcon from "@/shared/components/common/RadioIcon";
import { scaleFont } from "@/shared/utils/Normalize";

type ChooseBottomModalProps = {
  showModal: boolean;
  closeModal: () => void;
  headerTitle: string;
  data: { key: string; value: string }[];
  onSelect: (value: string) => void;
  value?: string;
};

const ChooseBottomModal = ({
  showModal,
  closeModal,
  headerTitle,
  data,
  onSelect,
  value = "",
}: ChooseBottomModalProps) => {
  const [selectedItem, setSelectedItem] = useState<string>(value);

  const rtl = isRTL();
  const { getThemeColor } = useTheme();
  const { slideAnim, fadeAnim, showAnimatedModalHandler, hideAnimatedModalHandler } =
    useModalAnimation();

  useEffect(() => {
    if (showModal) {
      showAnimatedModalHandler();
    } else {
      hideAnimatedModalHandler();
    }
  }, [showModal, showAnimatedModalHandler, hideAnimatedModalHandler]);

  const handleClose = () => {
    hideAnimatedModalHandler(closeModal);
  };

  const onChange = (itemValue: string) => {
    if (itemValue === selectedItem) {
      handleClose();
    } else {
      setSelectedItem(itemValue);
      setTimeout(() => {
        onSelect(itemValue);
      }, 200);
    }
  };

  return (
    <Modal
      visible={showModal}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={handleClose}>
        <Animated.View
          style={{ opacity: fadeAnim }}
          className={"absolute top-0 left-0 right-0 bottom-0 bg-[#00000050]"}
        />
      </TouchableWithoutFeedback>
      <Animated.View
        style={{
          transform: [{ translateY: slideAnim }],
          opacity: fadeAnim,
        }}
        className={"absolute bottom-0 left-0 right-0 bg-bgContainer rounded-t-3xl py-6"}
      >
        <View className={"flex-row items-center justify-between px-4"}>
          <Text
            style={styles.headerStyle}
            className={`${rtl ? "font-arBd" : "font-enBd"} text-mainColor`}
          >
            {headerTitle}
          </Text>
          <TouchableOpacity onPress={handleClose}>
            <Close color={getThemeColor("mainColor")} />
          </TouchableOpacity>
        </View>
        <View className={"mt-5 mb-8"}>
          {data.map((item) => (
            <TouchableOpacity
              key={item.key}
              onPress={() => {
                onChange(item.key);
              }}
              className={`w-[92%] h-16 flex-row self-center items-center gap-4 px-3 my-1 border rounded-xl ${item.value === selectedItem ? "bg-lightBgGreen border-greenColor" : "border-placeholder"}`}
            >
              <RadioIcon active={item.key === selectedItem} />
              <Text
                className={`${rtl ? "font-arMd" : "font-enMd"} ${item.key === selectedItem ? "text-primaryColor" : "text-mainColor"}`}
                style={styles.textStyle}
              >
                {item.value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  headerStyle: { fontSize: scaleFont(18) },
  textStyle: { fontSize: scaleFont(16) },
});

export default ChooseBottomModal;
