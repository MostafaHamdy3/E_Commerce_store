import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";

import translationEn from "./en.json";
import translationAr from "./ar.json";
import { TranslationService } from "../services/translation";

const getDeviceLanguage = (): string => {
  const savedLanguage = TranslationService.getLanguage();
  if (savedLanguage) {
    return savedLanguage;
  }

  const locales = getLocales();
  const deviceLanguage = locales[0]?.languageCode || "en";

  const supportedLanguages = ["en", "ar"];
  return supportedLanguages.includes(deviceLanguage) ? deviceLanguage : "en";
};

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: translationEn,
    },
    ar: {
      translation: translationAr,
    },
  },
  lng: getDeviceLanguage(),
  fallbackLng: "en",
  supportedLngs: ["en", "ar"],
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
