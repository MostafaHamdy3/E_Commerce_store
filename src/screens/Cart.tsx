import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import i18n from "../locales/i18n";
import { scaleFont } from "../utils/Normalize";
import { Button } from "../components/common/Button";
import { isRTL } from "../utils/I18nUtils";
import { NavigationProp } from "../types/navigation";

interface CartProps {
  navigation: NavigationProp;
}

const Cart = ({navigation}: CartProps) => {
  const rtl = isRTL();

  const goToProducts = () => {
    navigation.navigate("MainApp", { screen: "Home" });
  };

  return (
    <View className="flex-1 justify-center items-center bg-bgScreen">
      <Text
        style={styles.emptyText}
        className={`text-mainColor ${rtl ? 'font-arB' : 'font-enB'}`}
      >
        {i18n.t("cart.emptyCart")}
      </Text>
      <Text
        style={styles.whenAddText}
        className={`text-descColor mt-1 ${rtl ? 'font-arMd' : 'font-enMd'}`}
      >
        {i18n.t("cart.whenAdd")}
      </Text>
      <Image
        source={require("../assets/images/cart.png")}
        className="w-64 h-64 mb-6"
      />
      <Button
        btnText={i18n.t("cart.startShoppingNow")}
        onPress={goToProducts}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  emptyText: {
    fontSize: scaleFont(18),
  },
  whenAddText: {
    fontSize: scaleFont(15),
  },
});

export default Cart;
