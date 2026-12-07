import React, { useCallback, useEffect, useMemo } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { useRoute, type RouteProp } from "@react-navigation/native";
import { useInfiniteQuery } from "@tanstack/react-query";

import { useTheme } from "../../../shared/theme/ThemeContext";
import { checkInternetConnection } from "../../network/services/connection";
import NoInternetConnection from "../../network/components/NoInternetConnection";
import LoadingScreen from "../../../shared/components/LoadingScreen";
import EmptyState from "../../../shared/components/EmptyState";
import ProductCard from "../../products/components/ProductCard";
import { type RootStackParamList } from "../../../app/navigation/types";
import {
  getCategoryProducts,
  type ProductsResponse,
  type Product,
} from "../../products/services/products";
import { filterActiveProducts } from "../../products/utils/productHelpers";
import Header from "../../../shared/components/common/Header";

type CategoryProductsRouteProp = RouteProp<RootStackParamList, "CategoryProducts">;

const CategoryProducts = () => {
  const { getThemeColor } = useTheme();
  const route = useRoute<CategoryProductsRouteProp>();
  const { categorySlug, categoryName } = route.params;

  const {
    data: productsData,
    isLoading,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<ProductsResponse>({
    queryKey: ["products", "category", categorySlug],
    queryFn: ({ pageParam = 0 }) => getCategoryProducts(categorySlug, pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.products.length === 30 ? allPages.length : undefined;
    },
    initialPageParam: 0,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    checkInternetConnection();
  }, []);

  const allProducts = useMemo(() => {
    if (!productsData?.pages) return [];
    const products = productsData.pages.flatMap((page) => page.products);
    return filterActiveProducts(products);
  }, [productsData]);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} fromCategory />,
    [],
  );

  const keyExtractor = useCallback((item: Product) => item.id.toString(), []);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return <LoadingScreen />;
  }, [isFetchingNextPage]);

  const handleRefresh = () => {
    refetch();
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (allProducts.length === 0) {
    return (
      <>
        <NoInternetConnection />
        <EmptyState message="No products found in this category" />
      </>
    );
  }

  return (
    <>
      <NoInternetConnection />
      <Header title={categoryName} />
      <View className="flex-1 bg-bgScreen p-4">
        <FlatList
          data={allProducts}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl
              refreshing={isLoading && !!productsData}
              onRefresh={handleRefresh}
              colors={[getThemeColor("primaryColor")]}
              tintColor={getThemeColor("primaryColor")}
            />
          }
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          removeClippedSubviews={true}
          maxToRenderPerBatch={20}
          initialNumToRender={10}
          ListFooterComponent={renderFooter}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  columnWrapper: {
    justifyContent: "space-between",
  },
});

export default CategoryProducts;
