import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { SafeAreaView } from "react-native-safe-area-context";
import { configureReanimatedLogger, ReanimatedLogLevel } from "react-native-reanimated";
import { Provider as ReduxProvider } from "react-redux";
import { KeyboardProvider } from "react-native-keyboard-controller";

import "./global.css";
import { ProviderTheme } from "@/shared/theme/Provider";
import { store } from "@/app/store";
import AppNavigator from "@/app/navigation/AppNavigator";

configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

export default function App() {
  const [fontsLoaded] = useFonts({
    enRg: require("@/assets/fonts/SourceSans3-Regular.ttf"),
    enMd: require("@/assets/fonts/SourceSans3-Medium.ttf"),
    enB: require("@/assets/fonts/SourceSans3-Bold.ttf"),
    arRg: require("@/assets/fonts/IBMPlexSansArabic-Regular.ttf"),
    arMd: require("@/assets/fonts/IBMPlexSansArabic-Medium.ttf"),
    arB: require("@/assets/fonts/IBMPlexSansArabic-Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <KeyboardProvider>
      <ReduxProvider store={store}>
        <ProviderTheme>
          <StatusBar style="auto" />
          <SafeAreaView className="flex-1 bg-bgScreen" edges={["bottom"]}>
            <AppNavigator />
          </SafeAreaView>
        </ProviderTheme>
      </ReduxProvider>
    </KeyboardProvider>
  );
}
