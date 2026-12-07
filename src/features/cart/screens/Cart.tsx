import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import i18n from "../../../shared/i18n/i18n";
import { scaleFont } from "../../../shared/utils/Normalize";
import { Button } from "../../../shared/components/common/Button";
import { isRTL } from "../../../shared/i18n/I18nUtils";
import { type NavigationProp } from "../../../app/navigation/types";
import { type RootState } from "../../../app/store";
import { type CartItem, updateQuantity } from "../store/cartSlice";
import Header from "../../../shared/components/common/Header";

interface CartProps {
  navigation: NavigationProp;
}

const Cart = ({ navigation }: CartProps) => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const rtl = isRTL();

  const goToProducts = () => {
    navigation.navigate("MainApp", { screen: "Home" });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }: { item: CartItem }) => (
    <View className="flex-row items-center bg-bgContainer rounded-xl p-3 mx-4 mt-2">
      <View className="flex-1 flex-row items-center gap-3">
        <Image
          source={{ uri: item.thumbnail }}
          className="w-20 h-20 rounded-lg"
          resizeMode="cover"
        />
        <View className="flex-1">
          <Text
            className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
            style={styles.mediumText}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text className="text-descColor font-enRg mt-1" style={styles.itemPrice}>
            ${item.price}
          </Text>
        </View>
      </View>
      <View className="flex-row justify-center items-center gap-4 mt-1">
        <TouchableOpacity
          className="bg-borderColor px-3 rounded-md"
          onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
        >
          <Text className="text-mainColor font-enB" style={styles.quantityBtn}>
            -
          </Text>
        </TouchableOpacity>
        <Text className="text-mainColor font-enMd" style={styles.mediumText}>
          {item.quantity}
        </Text>
        <TouchableOpacity
          className="bg-borderColor px-3 rounded-md"
          onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
        >
          <Text className="text-mainColor font-enB" style={styles.quantityBtn}>
            +
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <>
      <Header title={i18n.t("cart.myCart")} hideBack />
      {cartItems.length === 0 ? (
        <View className="flex-1 justify-center bg-bgScreen">
          <Text
            style={styles.largeText}
            className={`text-center text-mainColor ${rtl ? "font-arB" : "font-enB"}`}
          >
            {i18n.t("cart.emptyCart")}
          </Text>
          <Text
            style={styles.whenAddText}
            className={`text-center text-descColor mt-1 ${rtl ? "font-arMd" : "font-enMd"}`}
          >
            {i18n.t("cart.whenAdd")}
          </Text>
          <View className="items-center">
            <Image source={require("../../../assets/images/cart.png")} className="w-64 h-64 mb-6" />
          </View>
          <View className="px-8 mt-6">
            <Button btnText={i18n.t("cart.startShoppingNow")} onPress={goToProducts} />
          </View>
        </View>
      ) : (
        <View className="flex-1 bg-bgScreen pt-4">
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
          <View className="mt-4 p-4 pb-8 bg-bgContainer rounded-lg">
            <View className="flex-row justify-between items-center mb-6 border-b-2 border-borderColor pb-4">
              <Text
                className={`text-mainColor ${rtl ? "font-arB" : "font-enB"}`}
                style={styles.mediumText}
              >
                {i18n.t("cart.total")}
              </Text>
              <Text className="text-mainColor font-enB" style={styles.largeText}>
                ${total.toFixed(2)}
              </Text>
            </View>
            <Button btnText={i18n.t("cart.checkout")} onPress={() => {}} />
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  largeText: {
    fontSize: scaleFont(18),
  },
  whenAddText: {
    fontSize: scaleFont(15),
  },
  mediumText: {
    fontSize: scaleFont(16),
  },
  itemPrice: {
    fontSize: scaleFont(14),
  },
  quantityBtn: {
    fontSize: scaleFont(20),
  },
});

export default Cart;
