import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { useTheme } from "../theme/ThemeContext";
import { selectAuth, logout } from "../store/authSlice";
import { logoutUser } from "../services/auth";
import { clearAuth } from "../utils/storage";
import { changeLanguage, getCurrentLanguage, isRTL } from "../utils/I18nUtils";
import { scaleFont } from "../utils/Normalize";
import UserIcon from "../assets/svgs/user.svg";

const Profile = () => {
  const { t } = useTranslation();
  const { getThemeColor } = useTheme();
  const dispatch = useDispatch();
  const { user } = useSelector(selectAuth);
  const rtl = isRTL();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  const handleLanguageChange = async (lang: string) => {
    if (lang === currentLang) return;
    setCurrentLang(lang);
    await changeLanguage(lang);
  };

  const handleLogout = async () => {
    Alert.alert(t("profile.logoutTitle"), t("profile.logoutConfirm"), [
      {
        text: t("profile.cancel"),
        style: "cancel",
      },
      {
        text: t("profile.logout"),
        style: "destructive",
        onPress: async () => {
          try {
            setIsLoggingOut(true);
            await logoutUser();
            clearAuth();
            dispatch(logout());
          } catch (error) {
            console.error("Logout failed:", error);
            Alert.alert(t("profile.error"), t("profile.logoutError"));
          } finally {
            setIsLoggingOut(false);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: getThemeColor("bgScreen") }]}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header */}
      <Text
        style={[
          styles.headerTitle,
          { color: getThemeColor("mainColor") },
          rtl && styles.textRTL,
        ]}
        className={rtl ? "font-arB" : "font-enB"}
      >
        {t("profile.title")}
      </Text>

      {/* User Info Section */}
      <View
        style={[
          styles.section,
          { backgroundColor: getThemeColor("bgContainer") },
        ]}
      >
        <View style={styles.userHeader}>
          <View
            style={[
              styles.avatarContainer,
              { backgroundColor: getThemeColor("primaryColor") },
            ]}
          >
            <UserIcon color="#fff" width={40} height={40} />
          </View>
          <View style={[styles.userInfo, rtl && styles.userInfoRTL]}>
            <Text
              style={[styles.userName, { color: getThemeColor("mainColor") }]}
              className={rtl ? "font-arB" : "font-enB"}
            >
              {user?.displayName || t("profile.noName")}
            </Text>
            <Text
              style={[styles.userEmail, { color: getThemeColor("descColor") }]}
              className={rtl ? "font-arMd" : "font-enMd"}
            >
              {user?.email || t("profile.noEmail")}
            </Text>
          </View>
        </View>
      </View>

      {/* Language Section */}
      <View
        style={[
          styles.section,
          { backgroundColor: getThemeColor("bgContainer") },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: getThemeColor("mainColor") },
            rtl && styles.textRTL,
          ]}
          className={rtl ? "font-arB" : "font-enB"}
        >
          {t("profile.language")}
        </Text>

        <View style={styles.languageContainer}>
          <TouchableOpacity
            style={[
              styles.languageOption,
              currentLang === "en" && {
                backgroundColor: getThemeColor("primaryColor"),
              },
              currentLang !== "en" && {
                borderColor: getThemeColor("borderColor"),
                borderWidth: 1,
              },
            ]}
            onPress={() => handleLanguageChange("en")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    currentLang === "en" ? "#fff" : getThemeColor("mainColor"),
                },
              ]}
              className="font-enMd"
            >
              English
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.languageOption,
              currentLang === "ar" && {
                backgroundColor: getThemeColor("primaryColor"),
              },
              currentLang !== "ar" && {
                borderColor: getThemeColor("borderColor"),
                borderWidth: 1,
              },
            ]}
            onPress={() => handleLanguageChange("ar")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    currentLang === "ar" ? "#fff" : getThemeColor("mainColor"),
                },
              ]}
              className="font-arMd"
            >
              العربية
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Logout Section */}
      <TouchableOpacity
        style={[
          styles.logoutButton,
          { backgroundColor: getThemeColor("error") },
        ]}
        onPress={handleLogout}
        disabled={isLoggingOut}
        activeOpacity={0.8}
      >
        <Text
          style={styles.logoutText}
          className={rtl ? "font-arB" : "font-enB"}
        >
          {isLoggingOut ? t("profile.loggingOut") : t("profile.logout")}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: scaleFont(28),
    marginBottom: 24,
  },
  textRTL: {
    textAlign: "right",
  },
  section: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: scaleFont(18),
    marginBottom: 16,
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  userInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userInfoRTL: {
    marginLeft: 0,
    marginRight: 16,
  },
  userName: {
    fontSize: scaleFont(20),
    marginBottom: 4,
  },
  userEmail: {
    fontSize: scaleFont(14),
  },
  languageContainer: {
    flexDirection: "row",
    gap: 12,
  },
  languageOption: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  languageText: {
    fontSize: scaleFont(16),
  },
  logoutButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  logoutText: {
    color: "#fff",
    fontSize: scaleFont(18),
  },
});
