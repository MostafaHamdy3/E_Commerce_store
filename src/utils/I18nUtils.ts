import { I18nManager, NativeModules, Platform } from "react-native";

import i18n from "../locales/i18n";
import { TranslationService } from "../services/translation";

export const changeLanguage = async (languageCode: string): Promise<void> => {
  const currentLang = i18n.language;
  if (currentLang === languageCode) {
    return;
  }
  TranslationService.setLanguage(languageCode);
  await i18n.changeLanguage(languageCode);
  const shouldBeRTL = languageCode === 'ar';
  I18nManager.forceRTL(shouldBeRTL);

  setTimeout(() => {
    if (Platform.OS === 'android') {
      NativeModules.DevSettings?.reload();
    } else {
      NativeModules.DevMenu?.reload();
    }
  }, 0);
};

export const getCurrentLanguage = (): string => {
  return i18n.language || 'en';
};

export const isRTL = (languageCode?: string): boolean => {
  const currentLang = languageCode || i18n.language || 'en';
  return currentLang.split('-')[0] === 'ar';
};
