import { type NativeStackNavigationProp } from "@react-navigation/native-stack";
import { type Product } from "../../features/products/services/products";

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  MainApp: {
    screen?: string;
  };
  CategoryProducts: {
    categorySlug: string;
    categoryName: string;
  };
  ProductDetails: {
    product: Product;
  };
  Cart: undefined;
  Favorites: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type ScreenProps<T extends keyof RootStackParamList> = {
  navigation: NativeStackNavigationProp<RootStackParamList, T>;
};
