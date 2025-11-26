import React, { useCallback, useEffect, useMemo } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from "react-native";

import { useProductsQuery } from "../hooks/useProductsQuery";
import ProductCard from "../components/ProductCard";
import { checkInternetConnection } from "../services/connection";
import NoInternetConnection from "../components/NoInternetConnection";
import { saveQueryCache } from "../utils/queryPersistence";
import { useTheme } from "../theme/ThemeContext";

const Products = () => {
  const { getThemeColor } = useTheme();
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
  }, [productsData?.pages?.length]);

  const handleRefresh = () => {
    refetchProducts();
  };

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const allProducts = useMemo(
    () => productsData?.pages.flatMap((page) => page.products.filter((p) => !p.isDeleted)) || [],
    [productsData?.pages]
  );

  const renderItem = useCallback(
    ({ item }: { item: any }) => <ProductCard product={item} />,
    []
  );

  const keyExtractor = useCallback((item: any) => item.id.toString(), []);

  if (productsLoading) {
    return (
      <View className={"flex-1 justify-center items-center bg-bgScreen"}>
        <ActivityIndicator
          size="large"
          color={getThemeColor('primaryColor')}
        />
      </View>
    );
  }

  return (
    <>
      <NoInternetConnection />
      <View className={"flex-1 bg-bgScreen p-4"}>
        <FlatList
          data={allProducts}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl
              refreshing={productsLoading && !!productsData}
              onRefresh={handleRefresh}
              colors={[getThemeColor('primaryColor')]}
              tintColor={getThemeColor('primaryColor')}
            />
          }
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<View style={{ height: 16 }} />}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          removeClippedSubviews={true}
          maxToRenderPerBatch={30}
          initialNumToRender={10}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator
                size="small"
                color={getThemeColor('primaryColor')}
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
        />
      </View>
    </>
  );
};

export default Products;
