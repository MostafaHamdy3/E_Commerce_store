import React, { useCallback, useEffect, useRef } from "react";
import { Modal, Text, View } from "react-native";

import * as LocalAuthentication from "expo-local-authentication";

import { Button } from "../../../shared/components/common/Button";
import i18n from "../../../shared/i18n/i18n";

type LockModalProps = {
  isVisible: boolean;
  unlockHandler: () => void;
};

const LockModal = ({ isVisible, unlockHandler }: LockModalProps) => {
  const isAuthenticating = useRef(false);

  const handleBiometric = useCallback(async () => {
    if (isAuthenticating.current) return;

    isAuthenticating.current = true;
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: i18n.t("lock.authenticate"),
        fallbackLabel: i18n.t("lock.enterPasscode"),
        cancelLabel: i18n.t("common.no"),
      });
      if (result.success) {
        unlockHandler();
      }
    } catch (error) {
      console.warn("handleBiometric ERROR ==>", error);
    } finally {
      isAuthenticating.current = false;
    }
  }, [unlockHandler]);

  useEffect(() => {
    if (isVisible && !isAuthenticating.current) {
      handleBiometric();
    }
  }, [isVisible, handleBiometric]);

  const retryUnlock = () => handleBiometric();

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={() => {}}
      statusBarTranslucent
    >
      <View className={"flex-1 items-center justify-center bg-bgScreen pb-16"}>
        <View className={"w-[92%] self-center bg-bgContainer p-6 rounded-lg shadow-lg"}>
          <Text className={"text-center text-mainColor font-enB text-lg mb-4"}>
            {i18n.t("lock.authenticate")}
          </Text>
          <Text className={"text-center text-secondaryColor mb-4"}>
            {i18n.t("lock.useBiometrics")}
          </Text>
          <Button btnText={i18n.t("lock.unLock")} onPress={retryUnlock} />
        </View>
      </View>
    </Modal>
  );
};

export default LockModal;
