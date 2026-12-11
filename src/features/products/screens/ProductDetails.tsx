import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import { useRoute, type RouteProp } from "@react-navigation/native";

import { useTheme } from "@/shared/theme/ThemeContext";
import { type RootStackParamList } from "@/app/navigation/types";
import { scaleFont } from "@/shared/utils/Normalize";
import NoInternetConnection from "@/features/network/components/NoInternetConnection";
import ReviewCard from "@/features/products/components/ReviewCard";
import { calculateDiscountedPrice } from "@/features/products/utils/productHelpers";
import Header from "@/shared/components/common/Header";
import CachedImage from "@/shared/components/common/CachedImage";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "@/features/cart/store/cartSlice";
import { type RootState } from "@/app/store";
import i18n from "@/shared/i18n/i18n";
import { isRTL } from "@/shared/i18n/I18nUtils";

type ProductDetailsRouteProp = RouteProp<RootStackParamList, "ProductDetails">;

const { width } = Dimensions.get("window");

const ProductDetails = () => {
  const route = useRoute<ProductDetailsRouteProp>();
  const { product } = route.params;
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const isInCart = cartItems.some((item) => item.id === product.id);

  const { getThemeColor } = useTheme();
  const rtl = isRTL();

  const initialImage =
    product.images && product.images.length > 0 ? product.images[0] : product.thumbnail;

  const [selectedImage, setSelectedImage] = useState(initialImage);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const discountedPrice = useMemo(
    () => calculateDiscountedPrice(product.price, product.discountPercentage),
    [product.price, product.discountPercentage],
  );

  const isInStock = product.stock > 0;

  const handleImageSelect = useCallback((image: string) => {
    setSelectedImage(image);
    setIsImageLoading(true);
  }, []);

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const addToCart = () => {
    dispatch(toggleCart(product));
  };

  const hasReviews = product.reviews && product.reviews.length > 0;

  return (
    <>
      <NoInternetConnection />
      <Header title="Product Details" />
      <ScrollView className="flex-1 bg-bgScreen">
        <View
          className="bg-bgContainer items-center justify-center my-4 rounded-lg"
          style={styles.imageContainer}
        >
          <CachedImage
            uri={selectedImage}
            style={styles.mainImage}
            contentFit="contain"
            onLoadEnd={handleImageLoad}
          />
          {isImageLoading && (
            <ActivityIndicator
              size="large"
              color={getThemeColor("primaryColor")}
              style={styles.imageLoader}
            />
          )}
        </View>

        {product.images && product.images.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4 py-3"
            contentContainerStyle={{ gap: 8 }}
          >
            {product.images.map((image, index) => (
              <TouchableOpacity
                key={`${image}-${index}`}
                onPress={() => handleImageSelect(image)}
                className={`rounded-lg overflow-hidden ${
                  selectedImage === image ? "border-2" : "border"
                } ${selectedImage === image ? "border-primaryColor" : "border-placeholder"}`}
              >
                <CachedImage uri={image} style={styles.thumbnail} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View className="px-4 pb-6">
          <View className="mt-4">
            <Text className="text-mainColor font-enB" style={styles.title}>
              {product.title}
            </Text>
            <Text
              className={`text-descColor ${rtl ? "font-arRg" : "font-enRg"} mt-1`}
              style={styles.description}
            >
              {i18n.t("products.brand")}: {product.brand}
            </Text>
          </View>

          <View className="flex-row justify-between items-center my-3">
            <View>
              <Text className="text-yellow-500 font-enB" style={styles.mediumText}>
                ⭐ {product.rating.toFixed(2)}
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View
                className={`w-3 h-3 rounded-full ${isInStock ? "bg-primaryColor" : "bg-error"}`}
              />
              <Text
                className={`${rtl ? "font-arMd" : "font-enMd"} ${isInStock ? "text-primaryColor" : "text-error"}`}
                style={styles.stock}
                numberOfLines={1}
              >
                {isInStock
                  ? `${i18n.t("products.inStock")} (${product.stock} ${i18n.t("products.available")})`
                  : i18n.t("products.outOfStock")}
              </Text>
            </View>
          </View>

          <View className="mt-2 p-4 bg-bgContainer rounded-xl">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-descColor font-enR line-through" style={styles.description}>
                  ${product.price.toFixed(2)}
                </Text>
                <Text className="text-mainColor font-enB" style={styles.price}>
                  ${discountedPrice.toFixed(2)}
                </Text>
              </View>
              <View className="bg-error px-3 py-2 rounded-full">
                <Text
                  className={`text-white ${rtl ? "font-arMd" : "font-enB"}`}
                  style={styles.discount}
                >
                  {i18n.t("products.discount")}: {product.discountPercentage}%
                </Text>
              </View>
            </View>
          </View>

          <View className="mt-6">
            <Text
              className={`text-mainColor ${rtl ? "font-arB" : "font-enB"}`}
              style={styles.sectionTitle}
            >
              {i18n.t("products.description")}
            </Text>
            <Text className="text-descColor font-enR mt-2 leading-6" style={styles.description}>
              {product.description}
            </Text>
          </View>

          {hasReviews && product.reviews && (
            <View className="mt-6">
              <Text
                className={`text-mainColor ${rtl ? "font-arB" : "font-enB"} mb-4`}
                style={styles.sectionTitle}
              >
                {i18n.t("products.customerReviews")}
              </Text>
              {product.reviews.map((review, index) => (
                <ReviewCard key={`review-${index}`} review={review} />
              ))}
            </View>
          )}

          {isInStock && (
            <TouchableOpacity
              className={`mt-6 py-4 rounded-xl items-center justify-center ${isInCart ? "bg-error" : "bg-primaryColor"}`}
              onPress={addToCart}
              activeOpacity={0.8}
            >
              <Text
                className={`text-white ${rtl ? "font-arB" : "font-enB"}`}
                style={styles.mediumText}
                numberOfLines={1}
              >
                {isInCart ? i18n.t("products.removeFromCart") : i18n.t("products.addToCart")}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 280,
    position: "relative",
  },
  mainImage: {
    width: width,
    height: 280,
  },
  imageLoader: {
    position: "absolute",
  },
  thumbnail: {
    width: 70,
    height: 70,
  },
  title: {
    fontSize: scaleFont(24),
  },
  mediumText: {
    fontSize: scaleFont(16),
  },
  ratingText: {
    fontSize: scaleFont(11),
  },
  price: {
    fontSize: scaleFont(28),
  },
  discount: {
    fontSize: scaleFont(12),
  },
  stock: {
    fontSize: scaleFont(13),
  },
  sectionTitle: {
    fontSize: scaleFont(18),
  },
  description: {
    fontSize: scaleFont(14),
  },
});

export default ProductDetails;
