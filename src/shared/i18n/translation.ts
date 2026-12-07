import { MMKV } from "react-native-mmkv";

const storage = new MMKV();

export class TranslationService {
  private static LANGUAGE_KEY = "appLanguage";

  static setLanguage(languageCode: string): void {
    storage.set(this.LANGUAGE_KEY, languageCode);
  }

  static getLanguage(): string | undefined {
    return storage.getString(this.LANGUAGE_KEY);
  }

  static clearLanguage(): void {
    storage.delete(this.LANGUAGE_KEY);
  }
}
