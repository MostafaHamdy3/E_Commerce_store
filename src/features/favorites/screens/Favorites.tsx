import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import i18n from "../../../shared/i18n/i18n";
import { scaleFont } from "../../../shared/utils/Normalize";
import { isRTL } from "../../../shared/i18n/I18nUtils";
import { type RootState } from "../../../app/store";
import { removeFromFavorites } from "../store/favoritesSlice";
import { toggleCart } from "../../cart/store/cartSlice";
import { useTheme } from "../../../shared/theme/ThemeContext";
import { type Product } from "../../products/services/products";
import { Button } from "../../../shared/components/common/Button";
import { type NavigationProp } from "../../../app/navigation/types";
import Header from "../../../shared/components/common/Header";
import Trash from "../../../assets/svgs/trash.svg";
import CartPlus from "../../../assets/svgs/cart-plus.svg";
import Shopping from "../../../assets/svgs/shopping-cart.svg";
import AddFavorite from "../../../assets/svgs/heart-plus.svg";

interface FavoritesProps {
  navigation: NavigationProp;
}

const Favorites = ({ navigation }: FavoritesProps) => {
  const dispatch = useDispatch();
  const { getThemeColor } = useTheme();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const rtl = isRTL();

  const goToProducts = () => {
    navigation.navigate("MainApp", { screen: "Home" });
  };

  const handleRemove = (id: number) => {
    dispatch(removeFromFavorites(id));
  };

  const handleAddToCart = (product: Product) => {
    dispatch(toggleCart(product));
  };

  const renderItem = ({ item }: { item: Product }) => {
    const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);

    return (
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
          <Text className="text-descColor font-enRg mt-1" style={styles.itemPrice}>
            ${item.price}
          </Text>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity
            className="bg-borderColor p-2 rounded-md"
            onPress={() => handleAddToCart(item)}
          >
            {isInCart ? (
              <Shopping
                width={24}
                height={24}
                color={getThemeColor("primaryColor")}
                fill={getThemeColor("primaryColor")}
              />
            ) : (
              <CartPlus width={24} height={24} color={getThemeColor("mainColor")} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            className="bg-borderColor p-2 rounded-md"
            onPress={() => handleRemove(item.id)}
          >
            <Trash width={20} height={20} color="#e74c3c" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <>
      <Header title={i18n.t("favorites.favorites")} />
      {favorites.length === 0 ? (
        <View className="flex-1 justify-center bg-bgScreen pb-8">
          <Text
            style={styles.emptyText}
            className={`text-center text-mainColor ${rtl ? "font-arB" : "font-enB"}`}
          >
            {i18n.t("favorites.emptyFavorites")}
          </Text>
          <Text
            style={styles.subText}
            className={`text-center text-descColor mt-1 mb-6 ${rtl ? "font-arMd" : "font-enMd"}`}
          >
            {i18n.t("favorites.whenAdd")}
          </Text>
          <View className="items-center">
            <AddFavorite width={148} height={148} color={getThemeColor("primaryColor")} />
          </View>
          <View className="px-8 mt-8">
            <Button btnText={i18n.t("cart.startShoppingNow")} onPress={goToProducts} />
          </View>
        </View>
      ) : (
        <View className="flex-1 bg-bgScreen px-4 pt-4">
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  emptyText: {
    fontSize: scaleFont(22),
  },
  subText: {
    fontSize: scaleFont(16),
  },
  itemTitle: {
    fontSize: scaleFont(14),
  },
  itemPrice: {
    fontSize: scaleFont(14),
  },
});

export default Favorites;
