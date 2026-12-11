import React, { useCallback, useEffect, useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { useProductsQuery } from "@/features/products/hooks/useProductsQuery";
import ProductCard from "@/features/products/components/ProductCard";
import LoadingScreen from "@/shared/components/LoadingScreen";
import { checkInternetConnection } from "@/features/network/services/connection";
import NoInternetConnection from "@/features/network/components/NoInternetConnection";
import { saveQueryCache } from "@/app/providers/queryPersistence";
import ThemedRefreshControl from "@/shared/components/common/ThemedRefreshControl";
import { type Product } from "@/features/products/services/products";
import {
  type CategoryGroup,
  filterActiveProducts,
  groupProductsByCategory,
} from "@/features/products/utils/productHelpers";
import { scaleFont } from "@/shared/utils/Normalize";
import Header from "@/shared/components/common/Header";
import i18n from "@/shared/i18n/i18n";

const MAX_PRODUCTS_PER_CATEGORY = 7;

const Products = () => {
  const {
    data: productsData,
    isLoading: productsLoading,
    refetch: refetchProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProductsQuery();

  useEffect(() => {
    checkInternetConnection();
  }, []);

  useEffect(() => {
    if (productsData?.pages) {
      saveQueryCache();
    }
  }, [productsData?.pages]);

  const allProducts = useMemo(() => {
    if (!productsData?.pages) return [];
    const products = productsData.pages.flatMap((page) => page.products);
    return filterActiveProducts(products);
  }, [productsData]);

  const categorizedProducts = useMemo(
    () => groupProductsByCategory(allProducts, MAX_PRODUCTS_PER_CATEGORY),
    [allProducts],
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} />,
    [],
  );

  const renderCategorySection = useCallback(
    ({ item }: { item: CategoryGroup }) => (
      <View className="mb-6">
        <Text className="font-bold text-mainColor capitalize mb-4" style={styles.categoryTitle}>
          {item.category}
        </Text>
        <FlatList
          data={item.products}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(product) => product.id.toString()}
          renderItem={renderItem}
        />
      </View>
    ),
    [renderItem],
  );

  const keyExtractor = useCallback((item: CategoryGroup) => item.category, []);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return <LoadingScreen />;
  }, [isFetchingNextPage]);

  const handleRefresh = () => {
    refetchProducts();
  };

  if (productsLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <NoInternetConnection />
      <Header title={i18n.t("products.products")} hideBack />
      <View className="flex-1 bg-bgScreen p-4">
        <FlatList
          data={categorizedProducts}
          keyExtractor={keyExtractor}
          renderItem={renderCategorySection}
          refreshControl={
            <ThemedRefreshControl
              refreshing={productsLoading && !!productsData}
              onRefresh={handleRefresh}
            />
          }
          showsVerticalScrollIndicator={false}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          initialNumToRender={5}
          ListFooterComponent={renderFooter}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  categoryTitle: {
    fontSize: scaleFont(20),
  },
});

export default Products;
