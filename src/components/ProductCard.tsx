import React, { memo } from "react";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";

import { scaleFont } from "../utils/Normalize";
import { RootStackParamList } from "../types/navigation";
import { Product } from "../services/products";
import { useTheme } from "../theme/ThemeContext";
import { RootState } from "../store/store";
import { toggleFavorite } from "../store/favoritesSlice";
import { toggleCart } from "../store/cartSlice";
import Heart from '../assets/svgs/heart-plus.svg';
import HeartFilled from '../assets/svgs/heart.svg';
import CartPlus from '../assets/svgs/cart-plus.svg';
import Shopping from '../assets/svgs/shopping-cart.svg';

type ProductCardNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type productCardProps = {
  product: Product;
  fromCategory?: boolean;
};

const ProductCard = ({ product, fromCategory }: productCardProps) => {
  const navigation = useNavigation<ProductCardNavigationProp>();
  const dispatch = useDispatch();

  const {getThemeColor} = useTheme();

  const isFavorite = useSelector((state: RootState) => 
    state.favorites.items.some((item) => item.id === product.id)
  );

  const isInCart = useSelector((state: RootState) =>
    state.cart.items.some((item) => item.id === product.id)
  );

  const handlePress = () => {
    navigation.navigate("ProductDetails", { product });
  };

  const onAddToFav = () => {
    dispatch(toggleFavorite(product));
  };

  const onAddToCart = () => {
    dispatch(toggleCart(product));
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className={`${fromCategory ? "w-[48%]" : "w-48 mr-2"} bg-bgContainer rounded-lg p-4 mb-4 ${Platform.OS === 'ios' ? 'shadow-sm' : 'shadow-md'}`}
    >
      <View className="w-48 h-48 self-center justify-center items-center mb-8">
        <Image
          source={{ uri: product.thumbnail }}
          className="w-36 h-36"
          resizeMode="cover"
        />
        <TouchableOpacity
          className="absolute top-2 left-2 z-10 bg-borderColor p-2 rounded-md"
          onPress={onAddToFav}
        >
          {isFavorite ? (
            <HeartFilled
              width={24}
              height={24}
              color={getThemeColor('primaryColor')}
              fill={getThemeColor('primaryColor')}
            />
          ) : (
            <Heart
              width={24}
              height={24}
              color={getThemeColor('mainColor')}
            />
          )}
        </TouchableOpacity>
        {product.stock > 0 && (
          <TouchableOpacity
            className="absolute bottom-2 left-2 z-10 bg-borderColor p-2 rounded-md"
            onPress={onAddToCart}
            activeOpacity={0.8}
          >
            {isInCart ? (
              <Shopping
                width={24}
                height={24}
                color={getThemeColor('primaryColor')}
                fill={getThemeColor('primaryColor')}
              />
            ) : (
              <CartPlus
                width={24}
                height={24}
                color={getThemeColor('mainColor')}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      <Text className={"text-descColor font-enMd text-md leading-5"} style={styles.productName} numberOfLines={2}>
        {product.title}
      </Text>
      <Text className={"text-mainColor font-enB mt-2"} style={styles.productPrice}>
        ${product.price}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  productName: {
    fontSize: scaleFont(14),
  },
  productPrice: {
    fontSize: scaleFont(16),
  },
});

const MemoizedProductCard = memo(ProductCard);

MemoizedProductCard.displayName = 'ProductCard';

export default MemoizedProductCard;
