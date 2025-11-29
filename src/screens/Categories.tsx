import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import React, { useCallback, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useCategoriesQuery } from "../hooks/useCategoriesQuery";
import { Category } from "../services/products";
import { useTheme } from "../theme/ThemeContext";
import { scaleFont } from "../utils/Normalize";
import NoInternetConnection from "../components/NoInternetConnection";
import LoadingScreen from "../components/LoadingScreen";
import CategoryCard from "../components/CategoryCard";
import { checkInternetConnection } from "../services/connection";
import { RootStackParamList } from "../types/navigation";
import { getCategoryColorScheme } from "../constants/colors";

type CategoriesNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Categories = () => {
  const { getThemeColor } = useTheme();
  const navigation = useNavigation<CategoriesNavigationProp>();
  const { data: categories, isLoading, refetch } = useCategoriesQuery();

  useEffect(() => {
    checkInternetConnection();
  }, []);

  const handleCategoryPress = useCallback(
    (categorySlug: string, categoryName: string) => {
      navigation.navigate("CategoryProducts", {
        categorySlug,
        categoryName,
      });
    },
    [navigation]
  );

  const renderCategoryCard = useCallback(
    ({ item }: { item: Category; index: number }) => (
      <CategoryCard
        category={item}
        colorScheme={getCategoryColorScheme(item.slug)}
        onPress={handleCategoryPress}
      />
    ),
    [handleCategoryPress]
  );

  const keyExtractor = useCallback((item: Category) => item.slug, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <NoInternetConnection />
      <View className="flex-1 bg-bgScreen">
        <View className="px-4 pt-6 pb-4">
          <Text className="text-textPrimary font-enB text-3xl">Categories</Text>
        </View>
        <FlatList
          data={categories}
          keyExtractor={keyExtractor}
          renderItem={renderCategoryCard}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading && !!categories}
              onRefresh={refetch}
              colors={[getThemeColor("primaryColor")]}
              tintColor={getThemeColor("primaryColor")}
            />
          }
        />
      </View>
    </>
  );
};

export default Categories;

const styles = StyleSheet.create({
  subtitle: {
    fontSize: scaleFont(14),
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
});