import React, { useCallback, useEffect, useRef, useState } from "react";
import { AppState, AppStateStatus, StyleSheet, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import BootSplash from "react-native-bootsplash";

import { useTheme } from "../theme/ThemeContext";
import Login from "../screens/Login";
import Products from "../screens/Products";
import Categories from "../screens/Categories";
import Profile from "../screens/Profile";
import Cart from "../screens/Cart";
import CategoryProducts from "../screens/CategoryProducts";
import ProductDetails from "../screens/ProductDetails";
import { RootStackParamList } from "../types/navigation";
import { clearAuth, getAccessToken } from "../utils/storage";
import { validateSession } from "../services/auth";
import { loginSuccess, selectAuth } from "../store/authSlice";
import {
  checkInternetConnection,
  initNetworkListener,
} from "../services/connection";
import LockModal from "../components/LockModal";
import { loadQueryCache, saveQueryCache } from "../utils/queryPersistence";
import { QueryProvider } from "../provider/QueryProvider";
import { isRTL } from "../utils/I18nUtils";
import i18n from "../locales/i18n";
import HomeIcon from "../assets/svgs/home.svg";
import CategoriesIcon from "../assets/svgs/products.svg";
import ProfileIcon from "../assets/svgs/user.svg";
import CartIcon from "../assets/svgs/cart.svg";
import { scaleFont } from "../utils/Normalize";
import { Signup } from "../screens/Signup";
import Favorites from "../screens/Favorites";

const Stack = createNativeStackNavigator<RootStackParamList>();
const BottomTab = createBottomTabNavigator();

function BottomTabNavigator() {
  const { getThemeColor } = useTheme();
  const rtl = isRTL();

  const getBottomTabIcon = (routeName: string, focused: boolean) => {
    const iconColor = focused
      ? getThemeColor("primaryColor")
      : getThemeColor("placeholder");
    switch (routeName) {
      case "Home":
        return <HomeIcon color={iconColor} />;
      case "Category":
        return <CategoriesIcon color={iconColor} />;
      case "Profile":
        return <ProfileIcon color={iconColor} />;
      case "Cart":
        return <CartIcon color={iconColor} />;
      default:
        return null;
    }
  };

  return (
    <BottomTab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => getBottomTabIcon(route.name, focused),
        tabBarActiveTintColor: getThemeColor("primaryColor"),
        tabBarInactiveTintColor: getThemeColor("placeholder"),
        tabBarLabel: ({ focused, children, color }) => (
          <Text
            className={`${
              rtl
                ? focused
                  ? "font-arB"
                  : "font-arMd"
                : focused
                  ? "font-enB"
                  : "font-enMd"
            }`}
            style={[styles.labelText, { color }]}
          >
            {i18n.t(`bottomTabs.${children}`)}
          </Text>
        ),
        tabBarStyle: {
          backgroundColor: getThemeColor("bgScreen"),
        },
        headerShown: false,
      })}
    >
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
  const [dehydratedState, setDehydratedState] = useState<unknown>(undefined);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange,
    );
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        const state = loadQueryCache();
        setDehydratedState(state);
        await checkInternetConnection();
        const token = await getAccessToken();
        if (token) {
          try {
            const response = await validateSession();
            if (response) {
              dispatch(loginSuccess(response.user));
              setIsLock(true);
            }
          } catch (error) {
            clearAuth();
            console.log("Session validation failed:", error);
          }
        }
      } catch (error) {
        console.log("App initialization error:", error);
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
  }, []);

  const handleAppStateChange = useCallback(
    async (nextAppState: AppStateStatus) => {
      const token = await getAccessToken();
      if (
        nextAppState === "active" &&
        appState.current === "background" &&
        token
      ) {
        setIsLock(true);
        saveQueryCache();
      }
      appState.current = nextAppState;
    },
    [],
  );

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
              <Stack.Screen
                name="CategoryProducts"
                component={CategoryProducts}
              />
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
