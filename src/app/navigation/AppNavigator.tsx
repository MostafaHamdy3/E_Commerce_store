import React, { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { AppState, type AppStateStatus, StyleSheet, Text, View } from "react-native";
import type { SvgProps } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import { NavigationContainer, type ParamListBase, type RouteProp } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createBottomTabNavigator,
  type BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";
import BootSplash from "react-native-bootsplash";
import { type DehydratedState } from "@tanstack/react-query";

import ThemedIcon from "../../shared/components/common/ThemedIcon";
import Login from "../../features/auth/screens/Login";
import Products from "../../features/products/screens/Products";
import Categories from "../../features/categories/screens/Categories";
import Profile from "../../features/profile/screens/Profile";
import Cart from "../../features/cart/screens/Cart";
import CategoryProducts from "../../features/categories/screens/CategoryProducts";
import ProductDetails from "../../features/products/screens/ProductDetails";
import { type RootStackParamList } from "./types";
import { getAccessToken } from "../../shared/utils/storage";
import { restoreSession } from "../../features/auth/services/auth";
import { loginSuccess, selectAuth } from "../../features/auth/store/authSlice";
import {
  checkInternetConnection,
  initNetworkListener,
} from "../../features/network/services/connection";
import LockModal from "../../features/auth/components/LockModal";
import { loadQueryCache, saveQueryCache } from "../providers/queryPersistence";
import { QueryProvider } from "../providers/QueryProvider";
import { isRTL } from "../../shared/i18n/I18nUtils";
import i18n from "../../shared/i18n/i18n";
import HomeIcon from "../../assets/svgs/home.svg";
import CategoriesIcon from "../../assets/svgs/products.svg";
import ProfileIcon from "../../assets/svgs/user.svg";
import CartIcon from "../../assets/svgs/cart.svg";
import { scaleFont } from "../../shared/utils/Normalize";
import { Signup } from "../../features/auth/screens/Signup";
import Favorites from "../../features/favorites/screens/Favorites";

const Stack = createNativeStackNavigator<RootStackParamList>();
const BottomTab = createBottomTabNavigator();

type TabRouteName = "Home" | "Category" | "Profile" | "Cart";

const TAB_ICONS: Record<TabRouteName, ComponentType<SvgProps>> = {
  Home: HomeIcon,
  Category: CategoriesIcon,
  Profile: ProfileIcon,
  Cart: CartIcon,
};

const TabBarIcon = ({ routeName, focused }: { routeName: string; focused: boolean }) => {
  const Icon = TAB_ICONS[routeName as TabRouteName];
  if (!Icon) return null;
  return <ThemedIcon Icon={Icon} color={focused ? "primaryColor" : "placeholder"} />;
};

const TabBarLabel = ({ label, focused }: { label: string; focused: boolean }) => {
  const rtl = isRTL();
  const font = rtl ? (focused ? "font-arB" : "font-arMd") : focused ? "font-enB" : "font-enMd";

  return (
    <Text
      className={`${font} ${focused ? "text-primaryColor" : "text-placeholder"}`}
      style={styles.labelText}
    >
      {i18n.t(`bottomTabs.${label}`)}
    </Text>
  );
};

const TabBarBackground = () => <View className="flex-1 bg-bgScreen" />;

const tabScreenOptions = ({
  route,
}: {
  route: RouteProp<ParamListBase>;
}): BottomTabNavigationOptions => ({
  headerShown: false,
  tabBarIcon: ({ focused }) => <TabBarIcon routeName={route.name} focused={focused} />,
  tabBarLabel: ({ focused, children }) => <TabBarLabel label={children} focused={focused} />,
  tabBarBackground: TabBarBackground,
});

function BottomTabNavigator() {
  return (
    <BottomTab.Navigator initialRouteName="Home" screenOptions={tabScreenOptions}>
      <BottomTab.Screen name="Home" component={Products} />
      <BottomTab.Screen name="Category" component={Categories} />
      <BottomTab.Screen name="Profile" component={Profile} />
      <BottomTab.Screen name="Cart" component={Cart} />
    </BottomTab.Navigator>
  );
}

const AppNavigator = () => {
  const dispatch = useDispatch();
  const appState = useRef<string | null | undefined>(AppState.currentState);

  const { isAuthenticated } = useSelector(selectAuth);

  const [isInitialized, setIsInitialized] = useState(false);
  const [isLock, setIsLock] = useState(false);
  const [dehydratedState, setDehydratedState] = useState<DehydratedState | undefined>(undefined);

  const handleAppStateChange = useCallback(async (nextAppState: AppStateStatus) => {
    const token = await getAccessToken();
    if (nextAppState === "active" && appState.current === "background" && token) {
      setIsLock(true);
      saveQueryCache();
    }
    appState.current = nextAppState;
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", handleAppStateChange);
    return () => subscription.remove();
  }, [handleAppStateChange]);

  useEffect(() => {
    const init = async () => {
      try {
        const state = loadQueryCache();
        setDehydratedState(state);
        await checkInternetConnection();
        const session = await restoreSession();
        if (session) {
          dispatch(loginSuccess(session.user));
          setIsLock(true);
        }
      } catch (error) {
        console.error("App initialization failed:", error);
      } finally {
        setIsInitialized(true);
      }
    };

    const unsubscribeNetListener = initNetworkListener();

    init().finally(() => {
      setTimeout(() => {
        BootSplash.hide({ fade: true }).catch(() => {});
      }, 100);
    });

    return () => {
      unsubscribeNetListener();
    };
  }, [dispatch]);

  const unlockHandler = useCallback(() => {
    setIsLock(false);
  }, []);

  if (!isInitialized) {
    return null;
  }

  if (isLock) {
    return <LockModal isVisible={isLock} unlockHandler={unlockHandler} />;
  }

  return (
    <QueryProvider dehydratedState={dehydratedState}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "fade",
            animationDuration: 500,
          }}
        >
          {isAuthenticated ? (
            <>
              <Stack.Screen
                name="MainApp"
                component={BottomTabNavigator}
                options={{ headerShown: false }}
              />
              <Stack.Screen name="CategoryProducts" component={CategoryProducts} />
              <Stack.Screen name="ProductDetails" component={ProductDetails} />
              <Stack.Screen name="Favorites" component={Favorites} />
            </>
          ) : (
            <>
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Signup" component={Signup} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </QueryProvider>
  );
};

const styles = StyleSheet.create({
  labelText: { fontSize: scaleFont(11) },
});

export default AppNavigator;
