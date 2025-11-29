import React, { memo } from "react";
import { Image, Platform, StyleSheet, Text, TouchableOpacity } from "react-native";
import { scaleFont } from "../utils/Normalize";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { Product } from "../services/products";

type ProductCardNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type productCardProps = {
  product: Product;
};

const ProductCard = ({ product }: productCardProps) => {
  const navigation = useNavigation<ProductCardNavigationProp>();

  const handlePress = () => {
    navigation.navigate("ProductDetails", { product });
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className={`w-48 mr-2 bg-bgContainer rounded-lg p-4 mb-4 ${Platform.OS === 'ios' ? 'shadow-sm' : 'shadow-md'}`}
    >
      <Image
        source={{ uri: product.thumbnail }}
        className="w-36 h-36 mb-2 self-center"
        resizeMode="cover"
      />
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
