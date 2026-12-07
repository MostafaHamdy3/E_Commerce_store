import React, { memo } from "react";
import {
  Image,
  type ImageSourcePropType,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { scaleFont } from "../../../shared/utils/Normalize";
import { type Category } from "../../products/services/products";

interface CategoryCardProps {
  category: Category;
  onPress: (categorySlug: string, categoryName: string) => void;
}

const categoryImages: Record<string, ImageSourcePropType> = {
  beauty: require("../../../assets/images/beauty.png"),
  fragrances: require("../../../assets/images/fragrances.png"),
  furniture: require("../../../assets/images/furniture.png"),
  groceries: require("../../../assets/images/groceries.png"),
  "home-decoration": require("../../../assets/images/home-decoration.png"),
  "kitchen-accessories": require("../../../assets/images/kitchen-accessories.png"),
  laptops: require("../../../assets/images/laptops.png"),
  "mens-shirts": require("../../../assets/images/mens-shirts.png"),
  "mens-shoes": require("../../../assets/images/mens-shoes.png"),
  "mens-watches": require("../../../assets/images/mens-watches.png"),
  "mobile-accessories": require("../../../assets/images/mobile-accessories.png"),
  motorcycle: require("../../../assets/images/motorcycle.png"),
  "skin-care": require("../../../assets/images/skin-care.png"),
  smartphones: require("../../../assets/images/smartphones.png"),
  "sports-accessories": require("../../../assets/images/sports-accessories.png"),
  sunglasses: require("../../../assets/images/sunglasses.png"),
  tablets: require("../../../assets/images/tablets.png"),
  tops: require("../../../assets/images/tops.png"),
  vehicle: require("../../../assets/images/vehicle.png"),
  "womens-bags": require("../../../assets/images/womens-bags.png"),
  "womens-dresses": require("../../../assets/images/womens-dresses.png"),
  "womens-jewellery": require("../../../assets/images/womens-jewellery.png"),
  "womens-shoes": require("../../../assets/images/womens-shoes.png"),
  "womens-watches": require("../../../assets/images/womens-watches.png"),
};

const CategoryCard = ({ category, onPress }: CategoryCardProps) => {
  const handlePress = () => {
    onPress(category.slug, category.name);
  };

  const categoryImage = categoryImages[category.slug];

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      className={`flex-1 items-center bg-bgContainer m-2 rounded-2xl p-4 ${
        Platform.OS === "ios" ? "shadow-md" : "shadow-lg"
      }`}
    >
      <Image source={categoryImage} className="w-32 h-32" resizeMode="contain" />
      <Text
        className="text-mainColor font-enB capitalize mt-4"
        style={styles.categoryName}
        numberOfLines={1}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    minHeight: 160,
  },
  categoryName: {
    flexShrink: 1,
    fontSize: scaleFont(16),
  },
  icon: {
    fontSize: scaleFont(54),
  },
  viewText: {
    fontSize: scaleFont(12),
  },
});

export default memo(CategoryCard);
