import Axios from "./axiosConfig";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  isDeleted?: boolean;
  reviews?: Review[];
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const DEFAULT_LIMIT = 30;

export const getProducts = async (pageParam = 0): Promise<ProductsResponse> => {
  try {
    const skip = pageParam * DEFAULT_LIMIT;
    const resp = await Axios.get<ProductsResponse>(`/products?limit=${DEFAULT_LIMIT}&skip=${skip}`);
    return resp.data;
  } catch (error) {
    console.log("getProducts ERROR ===>", error);
    throw error;
  }
};

export const getCategoryProducts = async (
  category: string,
  pageParam = 0
): Promise<ProductsResponse> => {
  try {
    const skip = pageParam * DEFAULT_LIMIT;
    const resp = await Axios.get<ProductsResponse>(
      `/products/category/${category}?limit=${DEFAULT_LIMIT}&skip=${skip}`
    );
    return resp.data;
  } catch (error) {
    console.log("getCategoryProducts ERROR ===>", error);
    throw error;
  }
};

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export const getCategories = async (): Promise<Category[]> => {
  try {
    const resp = await Axios.get<Category[]>("/products/categories");
    return resp.data;
  } catch (error) {
    console.log("getCategories ERROR ===>", error);
    throw error;
  }
};

export const getProductById = async (productId: number): Promise<Product> => {
  try {
    const resp = await Axios.get<Product>(`/products/${productId}`);
    return resp.data;
  } catch (error) {
    console.log("getProductById ERROR ===>", error);
    throw error;
  }
};
