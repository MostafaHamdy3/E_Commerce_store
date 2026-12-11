import { type Product } from "@/features/products/services/products";

export interface CategoryGroup {
  category: string;
  products: Product[];
}

export const calculateDiscountedPrice = (price: number, discountPercentage: number): number => {
  return price - (price * discountPercentage) / 100;
};

export const groupProductsByCategory = (
  products: Product[],
  maxPerCategory: number = 7,
): CategoryGroup[] => {
  const categoryMap: Record<string, Product[]> = {};

  products.forEach((product) => {
    const { category } = product;
    if (!categoryMap[category]) {
      categoryMap[category] = [];
    }
    if (categoryMap[category].length < maxPerCategory) {
      categoryMap[category].push(product);
    }
  });

  return Object.entries(categoryMap).map(([category, products]) => ({
    category,
    products,
  }));
};

export const filterActiveProducts = (products: Product[]): Product[] => {
  return products.filter((product) => !product.isDeleted);
};
