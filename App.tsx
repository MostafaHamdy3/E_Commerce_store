import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { SafeAreaView } from "react-native-safe-area-context";
import { configureReanimatedLogger, ReanimatedLogLevel } from "react-native-reanimated";
import { Provider as ReduxProvider } from "react-redux";
import { KeyboardProvider } from "react-native-keyboard-controller";

import "./global.css";
import { ProviderTheme } from "./src/shared/theme/Provider";
import { store } from "./src/app/store";
import AppNavigator from "./src/app/navigation/AppNavigator";
import { useTheme } from "./src/shared/theme/ThemeContext";

configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

function AppContent() {
  const { theme } = useTheme();

  return (
    <>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <SafeAreaView className="flex-1 bg-bgScreen" edges={["bottom"]}>
        <AppNavigator />
      </SafeAreaView>
    </>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    enRg: require("./src/assets/fonts/SourceSans3-Regular.ttf"),
    enMd: require("./src/assets/fonts/SourceSans3-Medium.ttf"),
    enB: require("./src/assets/fonts/SourceSans3-Bold.ttf"),
    arRg: require("./src/assets/fonts/IBMPlexSansArabic-Regular.ttf"),
    arMd: require("./src/assets/fonts/IBMPlexSansArabic-Medium.ttf"),
    arB: require("./src/assets/fonts/IBMPlexSansArabic-Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <KeyboardProvider>
      <ReduxProvider store={store}>
        <ProviderTheme>
          <AppContent />
        </ProviderTheme>
      </ReduxProvider>
    </KeyboardProvider>
  );
}
