import { FlatList, StyleSheet, View } from "react-native";
import React, { useCallback, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { type NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useCategoriesQuery } from "@/features/categories/hooks/useCategoriesQuery";
import { type Category } from "@/features/products/services/products";
import ThemedRefreshControl from "@/shared/components/common/ThemedRefreshControl";
import { scaleFont } from "@/shared/utils/Normalize";
import NoInternetConnection from "@/features/network/components/NoInternetConnection";
import LoadingScreen from "@/shared/components/LoadingScreen";
import CategoryCard from "@/features/categories/components/CategoryCard";
import { checkInternetConnection } from "@/features/network/services/connection";
import { type RootStackParamList } from "@/app/navigation/types";
import i18n from "@/shared/i18n/i18n";
import Header from "@/shared/components/common/Header";

type CategoriesNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Categories = () => {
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
            <ThemedRefreshControl
              refreshing={isLoading && !!categories}
              onRefresh={handleRefresh}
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
