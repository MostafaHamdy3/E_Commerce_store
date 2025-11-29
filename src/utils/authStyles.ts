import { StyleSheet } from "react-native";
import { scaleFont } from "./Normalize";

export const authStyles = StyleSheet.create({
  welcomeText: { fontSize: scaleFont(27) },
  continueText: { fontSize: scaleFont(14) },
  errorText: { fontSize: scaleFont(12) },
});
