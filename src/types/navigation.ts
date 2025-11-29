import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Product } from '../services/products';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  CategoryProducts: {
    categorySlug: string;
    categoryName: string;
  };
  ProductDetails: {
    product: Product;
  };
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type ScreenProps<T extends keyof RootStackParamList> = {
  navigation: NativeStackNavigationProp<RootStackParamList, T>;
};
