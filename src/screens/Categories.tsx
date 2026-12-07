import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import React, { useCallback, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { type NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useCategoriesQuery } from "../hooks/useCategoriesQuery";
import { type Category } from "../services/products";
import { useTheme } from "../theme/ThemeContext";
import { scaleFont } from "../utils/Normalize";
import NoInternetConnection from "../components/NoInternetConnection";
import LoadingScreen from "../components/LoadingScreen";
import CategoryCard from "../components/CategoryCard";
import { checkInternetConnection } from "../services/connection";
import { type RootStackParamList } from "../types/navigation";
import i18n from "../locales/i18n";
import Header from "../components/common/Header";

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
    [navigation],
  );

  const renderCategoryCard = useCallback(
    ({ item }: { item: Category; index: number }) => (
      <CategoryCard category={item} onPress={handleCategoryPress} />
    ),
    [handleCategoryPress],
  );

  const keyExtractor = useCallback((item: Category) => item.slug, []);

  const handleRefresh = () => {
    refetch();
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <NoInternetConnection />
      <Header title={i18n.t("products.categories")} hideBack />
      <View className="flex-1 bg-bgScreen pt-4">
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
              onRefresh={handleRefresh}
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
