import { useQuery } from "@tanstack/react-query";
import { getCategories, type Category } from "@/features/products/services/products";

export const useCategoriesQuery = () =>
  useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
