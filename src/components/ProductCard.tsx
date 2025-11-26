import React, { memo } from "react";
import { Image, Platform, Text, View } from "react-native";

interface Product {
  id: number;
  title: string;
  thumbnail: string;
  isDeleted?: boolean;
}

type productCardProps = {
  product: Product;
};

const ProductCard = ({ product }: productCardProps) => {
  return (
    <View className={`w-[48%] bg-bgContainer rounded-lg p-4 mb-4 items-center ${Platform.OS === 'ios' ? 'shadow-sm' : 'shadow-md'}`}>
      <Image
        source={{ uri: product.thumbnail }}
        className="w-36 h-36 mb-2"
        resizeMode="cover"
      />
      <Text className={"text-center text-mainColor font-enMd text-md leading-5"}>
        {product.title}
      </Text>
    </View>
  );
};

const MemoizedProductCard = memo(ProductCard);

MemoizedProductCard.displayName = 'ProductCard';

export default MemoizedProductCard;
