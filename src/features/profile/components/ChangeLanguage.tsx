import React, { useState } from "react";
import { useSelector } from "react-redux";

import Language from "../../../assets/svgs/language.svg";
import SettingCard from "./SettingCard";
import ChooseBottomModal from "../../../shared/components/modals/ChooseBottomModal";
import { changeLanguage, getCurrentLanguage, isRTL } from "../../../shared/i18n/I18nUtils";
import i18n from "../../../shared/i18n/i18n";
import { selectAuth } from "../../auth/store/authSlice";
import { updateLanguagePreference } from "../services/userPreferences";

const ChangeLanguage = () => {
  const rtl = isRTL();
  const { user } = useSelector(selectAuth);

  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const openLanguageModal = () => {
    setShowLanguageModal(true);
  };

  const closeLanguageModal = () => {
    setShowLanguageModal(false);
  };

  const handleLanguageSelect = async (languageCode: string) => {
    try {
      // Update language preference in Firestore FIRST (before reload)
      if (user?.uid) {
        await updateLanguagePreference(user.uid, languageCode);
      }

      // Then change language (includes reload)
      await changeLanguage(languageCode);
      setCurrentLanguage(languageCode);
    } catch (error) {
      console.error("Error changing language:", error);
    }
  };

  return (
    <>
      <ChooseBottomModal
        showModal={showLanguageModal}
        closeModal={closeLanguageModal}
        headerTitle={i18n.t("settings.selectLanguage")}
        data={[
          { key: "ar", value: i18n.t("settings.arabic") },
          { key: "en", value: i18n.t("settings.english") },
        ]}
        value={currentLanguage}
        onSelect={handleLanguageSelect}
      />
      <SettingCard
        leftText={rtl ? i18n.t("settings.arabic") : i18n.t("settings.english")}
        rightText={i18n.t("settings.language")}
        SVGIcon={<Language width={24} height={24} />}
        onPress={openLanguageModal}
      />
    </>
  );
};

export default ChangeLanguage;
