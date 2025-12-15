import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import i18n from "../locales/i18n";
import { scaleFont } from "../utils/Normalize";
import { Button } from "../components/common/Button";
import { isRTL } from "../utils/I18nUtils";
import { NavigationProp } from "../types/navigation";
import { RootState } from "../store/store";
import { CartItem, removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { useTheme } from "../theme/ThemeContext";
import Trash from "../assets/svgs/trash.svg";

interface CartProps {
  navigation: NavigationProp;
}

const Cart = ({ navigation }: CartProps) => {
  const dispatch = useDispatch();
  const { getThemeColor } = useTheme();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const rtl = isRTL();

  const goToProducts = () => {
    navigation.navigate("MainApp", { screen: "Home" });
  };

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }: { item: CartItem }) => (
    <View className="flex-row bg-bgContainer rounded-lg p-3 mb-3 items-center">
      <Image
        source={{ uri: item.thumbnail }}
        className="w-20 h-20 rounded-lg"
        resizeMode="cover"
      />
      <View className="flex-1 ml-3">
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={styles.itemTitle}
          numberOfLines={2}
        >
          {item.title}
        </Text>
        <Text className={`text-descColor ${rtl ? "font-arR" : "font-enR"} mt-1`} style={styles.itemPrice}>
          ${item.price}
        </Text>
        <View className="flex-row items-center mt-2 gap-3">
          <TouchableOpacity
            className="bg-borderColor px-3 py-1 rounded-md"
            onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
          >
            <Text className="text-mainColor font-enB" style={styles.quantityBtn}>-</Text>
          </TouchableOpacity>
          <Text className="text-mainColor font-enMd" style={styles.quantity}>
            {item.quantity}
          </Text>
          <TouchableOpacity
            className="bg-borderColor px-3 py-1 rounded-md"
            onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
          >
            <Text className="text-mainColor font-enB" style={styles.quantityBtn}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        className="bg-borderColor p-2 rounded-md"
        onPress={() => handleRemove(item.id)}
      >
        <Trash width={20} height={20} color="#e74c3c" />
      </TouchableOpacity>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 justify-center items-center bg-bgScreen">
        <Text
          style={styles.emptyText}
          className={`text-mainColor ${rtl ? "font-arB" : "font-enB"}`}
        >
          {i18n.t("cart.emptyCart")}
        </Text>
        <Text
          style={styles.whenAddText}
          className={`text-descColor mt-1 ${rtl ? "font-arMd" : "font-enMd"}`}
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
  }

  return (
    <View className="flex-1 bg-bgScreen px-4 pt-4">
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View className="mt-4 pb-6">
            <View className="flex-row justify-between items-center bg-bgContainer p-4 rounded-lg mb-4">
              <Text className={`text-mainColor ${rtl ? "font-arB" : "font-enB"}`} style={styles.totalLabel}>
                {i18n.t("cart.total")}
              </Text>
              <Text className="text-mainColor font-enB" style={styles.totalPrice}>
                ${total.toFixed(2)}
              </Text>
            </View>
            <Button btnText={i18n.t("cart.checkout")} onPress={() => {}} />
          </View>
        }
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
  itemTitle: {
    fontSize: scaleFont(14),
  },
  itemPrice: {
    fontSize: scaleFont(14),
  },
  quantity: {
    fontSize: scaleFont(16),
  },
  quantityBtn: {
    fontSize: scaleFont(18),
  },
  totalLabel: {
    fontSize: scaleFont(16),
  },
  totalPrice: {
    fontSize: scaleFont(18),
  },
});

export default Cart;
