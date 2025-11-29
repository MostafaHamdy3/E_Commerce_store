import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";

import { useTheme } from "../theme/ThemeContext";
import { RootStackParamList } from "../types/navigation";
import { scaleFont } from "../utils/Normalize";
import NoInternetConnection from "../components/NoInternetConnection";
import ReviewCard from "../components/ReviewCard";
import { useHeaderConfig } from "../hooks/useHeaderConfig";
import { calculateDiscountedPrice } from "../utils/productHelpers";

type ProductDetailsRouteProp = RouteProp<RootStackParamList, "ProductDetails">;

const { width } = Dimensions.get("window");

const ProductDetails = () => {
  const { getThemeColor } = useTheme();
  const route = useRoute<ProductDetailsRouteProp>();
  const { product } = route.params;

  const initialImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : product.thumbnail;
  
  const [selectedImage, setSelectedImage] = useState(initialImage);
  const [isImageLoading, setIsImageLoading] = useState(true);

  useHeaderConfig({ title: "Product Details" });

  const discountedPrice = useMemo(
    () => calculateDiscountedPrice(product.price, product.discountPercentage),
    [product.price, product.discountPercentage]
  );

  const isInStock = product.stock > 0;

  const handleImageSelect = useCallback((image: string) => {
    setSelectedImage(image);
    setIsImageLoading(true);
  }, []);

  const handleImageLoad = useCallback(() => {
    setIsImageLoading(false);
  }, []);

  const hasReviews = product.reviews && product.reviews.length > 0;

  return (
    <>
      <NoInternetConnection />
      <ScrollView className="flex-1 bg-bgScreen">
        {/* Main Image */}
        <View className="bg-white items-center justify-center" style={styles.imageContainer}>
          <Image
            source={{ uri: selectedImage }}
            style={styles.mainImage}
            resizeMode="contain"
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

        {/* Image Thumbnails */}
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
                }`}
                style={{
                  borderColor:
                    selectedImage === image
                      ? getThemeColor("primaryColor")
                      : getThemeColor("placeholder"),
                }}
              >
                <Image
                  source={{ uri: image }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View className="px-4 pb-6">
          {/* Title and Brand */}
          <View className="mt-4">
            <Text className="text-textPrimary font-enB" style={styles.title}>
              {product.title}
            </Text>
            <Text className="text-descColor font-enR mt-1" style={styles.brand}>
              Brand: {product.brand}
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-descColor font-enR capitalize ml-1" style={styles.category}>
                {product.category}
              </Text>
            </View>
          </View>

          {/* Rating */}
          <View className="flex-row items-center mt-3">
            <Text className="text-yellow-500 font-enB" style={styles.rating}>
              ⭐ {product.rating.toFixed(1)}
            </Text>
            <Text className="text-descColor font-enR ml-2" style={styles.ratingText}>
              ({product.rating} out of 5)
              {hasReviews && product.reviews && ` • ${product.reviews.length} reviews`}
            </Text>
          </View>

          {/* Price Section */}
          <View className="mt-4 p-4 bg-bgContainer rounded-xl">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-descColor font-enR line-through" style={styles.originalPrice}>
                  ${product.price.toFixed(2)}
                </Text>
                <Text className="text-mainColor font-enB" style={styles.price}>
                  ${discountedPrice.toFixed(2)}
                </Text>
              </View>
              <View className="bg-red-500 px-3 py-2 rounded-full">
                <Text className="text-white font-enB" style={styles.discount}>
                  {product.discountPercentage}% OFF
                </Text>
              </View>
            </View>
          </View>

          {/* Stock Status */}
          <View className="mt-4 flex-row items-center">
            <View
              className={`w-3 h-3 rounded-full mr-2 ${
                isInStock ? "bg-green-500" : "bg-red-500"
              }`}
            />
            <Text
              className={`font-enM ${
                isInStock ? "text-green-600" : "text-red-600"
              }`}
              style={styles.stock}
            >
              {isInStock ? `In Stock (${product.stock} available)` : "Out of Stock"}
            </Text>
          </View>

          {/* Description */}
          <View className="mt-6">
            <Text className="text-textPrimary font-enB" style={styles.sectionTitle}>
              Description
            </Text>
            <Text className="text-descColor font-enR mt-2 leading-6" style={styles.description}>
              {product.description}
            </Text>
          </View>

          {/* Reviews Section */}
          {hasReviews && product.reviews && (
            <View className="mt-6">
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-textPrimary font-enB" style={styles.sectionTitle}>
                  Customer Reviews
                </Text>
                <View className="flex-row items-center bg-yellow-100 px-3 py-1 rounded-full">
                  <Text style={styles.reviewStar}>⭐</Text>
                  <Text className="text-textPrimary font-enB ml-1" style={styles.reviewRating}>
                    {product.rating.toFixed(1)}
                  </Text>
                  <Text className="text-descColor font-enR ml-1" style={styles.reviewCount}>
                    ({product.reviews.length})
                  </Text>
                </View>
              </View>
              {product.reviews.map((review, index) => (
                <ReviewCard key={`review-${index}`} review={review} />
              ))}
            </View>
          )}

          {/* Add to Cart Button */}
          <TouchableOpacity
            className="mt-6 py-4 rounded-xl items-center justify-center"
            style={{ 
              backgroundColor: isInStock 
                ? getThemeColor("primaryColor") 
                : getThemeColor("descColor"),
            }}
            activeOpacity={0.8}
            disabled={!isInStock}
          >
            <Text className="text-white font-enB" style={styles.buttonText}>
              {isInStock ? "Add to Cart" : "Out of Stock"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 350,
    position: "relative",
  },
  mainImage: {
    width: width,
    height: 350,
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
  brand: {
    fontSize: scaleFont(14),
  },
  categoryIcon: {
    fontSize: scaleFont(16),
  },
  category: {
    fontSize: scaleFont(14),
  },
  rating: {
    fontSize: scaleFont(16),
  },
  ratingText: {
    fontSize: scaleFont(12),
  },
  originalPrice: {
    fontSize: scaleFont(14),
  },
  price: {
    fontSize: scaleFont(28),
  },
  discount: {
    fontSize: scaleFont(12),
  },
  stock: {
    fontSize: scaleFont(14),
  },
  sectionTitle: {
    fontSize: scaleFont(18),
  },
  description: {
    fontSize: scaleFont(14),
  },
  buttonText: {
    fontSize: scaleFont(16),
  },
  reviewStar: {
    fontSize: scaleFont(14),
  },
  reviewRating: {
    fontSize: scaleFont(14),
  },
  reviewCount: {
    fontSize: scaleFont(12),
  },
});

export default ProductDetails;
