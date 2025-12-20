import React, { useEffect } from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  Animated,
} from "react-native";

import i18n from "../../locales/i18n";
import { Button } from "../common/Button";
import { scaleFont } from "../../utils/Normalize";
import { isRTL } from "../../utils/I18nUtils";
import { useModalAnimation } from "../../hooks/useModalAnimation";

type ConfirmModalProps = {
  showModal: boolean;
  closeModal: () => void;
  mainModalText: string;
  confirmPress: () => void;
  onCancelPress?: () => void;
  isLoading?: boolean;
};

const ConfirmModal = ({
  showModal,
  closeModal,
  mainModalText,
  confirmPress,
  onCancelPress,
  isLoading,
}: ConfirmModalProps) => {
  const rtl = isRTL();

  const {
    slideAnim,
    fadeAnim,
    showAnimatedModalHandler,
    hideAnimatedModalHandler,
  } = useModalAnimation();

  useEffect(() => {
    if (showModal) {
      showAnimatedModalHandler();
    } else {
      hideAnimatedModalHandler();
    }
  }, [showModal]);

  const handleClose = () => {
    hideAnimatedModalHandler(closeModal);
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
        className="absolute inset-0 justify-center items-center pointer-events-box-none"
      >
        <Animated.View className="w-[94%] justify-center items-center bg-bgContainer rounded-3xl py-8 px-4 pointer-events-auto">
          <Image
            source={require("../../assets/images/warn.png")}
            className="w-16 h-16"
          />
          <Text
            className={`text-mainColor ${rtl ? "font-arB" : "font-enMd"} my-6`}
            style={styles.headerStyle}
          >
            {mainModalText}
          </Text>
          <View className="w-[92%] gap-2 ">
            <Button
              btnText={i18n.t("common.yes")}
              onPress={confirmPress}
              isLoading={isLoading}
            />
            <Button
              btnText={i18n.t("common.no")}
              onPress={onCancelPress || closeModal}
              isCancelBtn
            />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  headerStyle: {
    fontSize: scaleFont(18),
  },
});

export default ConfirmModal;
