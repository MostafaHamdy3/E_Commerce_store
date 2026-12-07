import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";

import { selectAuth, logout } from "../../auth/store/authSlice";
import { clearAuth } from "../../../shared/utils/storage";
import { isRTL } from "../../../shared/i18n/I18nUtils";
import { scaleFont } from "../../../shared/utils/Normalize";
import ChangeLanguage from "../components/ChangeLanguage";
import ChangeTheme from "../components/ChangeTheme";
import ConfirmModal from "../../../shared/components/modals/ConfirmModal";
import { auth } from "../../../../FirebaseConfig";
import UserIcon from "../../../assets/svgs/user.svg";
import FavoriteCard from "../components/FavoriteCard";
import Header from "../../../shared/components/common/Header";
import i18n from "../../../shared/i18n/i18n";

const Profile = () => {
  const dispatch = useDispatch();

  const { user } = useSelector(selectAuth);

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const rtl = isRTL();

  const onShowConfirmModal = async () => {
    setShowLogoutModal(true);
  };

  const onCloseConfirmModal = () => {
    setShowLogoutModal(false);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await signOut(auth);
      clearAuth();
      dispatch(logout());
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {showLogoutModal && (
        <ConfirmModal
          showModal={showLogoutModal}
          closeModal={onCloseConfirmModal}
          mainModalText={i18n.t("settings.logoutSure")}
          confirmPress={handleLogout}
          isLoading={isLoggingOut}
        />
      )}
      <Header title={i18n.t("settings.profile")} hideBack />
      <View className="flex-1 bg-bgScreen p-5 py-8">
        <ScrollView>
          <View className="bg-bgContainer p-4 mb-5 rounded-2xl">
            <View className="flex-row items-center gap-4">
              <View className="justify-center items-center bg-primaryColor w-20 h-20 rounded-full">
                <UserIcon color="#fff" width={40} height={40} />
              </View>
              <View>
                <Text
                  style={styles.userName}
                  className={`text-mainColor ${rtl ? "font-arB" : "font-enB"} mb-1`}
                >
                  {user?.displayName}
                </Text>
                <Text
                  style={styles.userEmail}
                  className={`text-descColor ${rtl ? "font-arMd" : "font-enMd"}`}
                >
                  {user?.email}
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-bgContainer rounded-2xl shadow-sm">
            <ChangeLanguage />
            <View className="w-full border-b border-borderColor" />
            <ChangeTheme />
          </View>

          <FavoriteCard />
        </ScrollView>
        <TouchableOpacity
          className="justify-center items-center bg-error py-4 rounded-2xl"
          onPress={onShowConfirmModal}
          disabled={isLoggingOut}
          activeOpacity={0.8}
        >
          <Text
            style={styles.logoutText}
            className={`text-white ${rtl ? "font-arMd" : "font-enMd"}`}
          >
            {i18n.t("settings.logout")}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Profile;

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: scaleFont(28),
  },
  userName: {
    fontSize: scaleFont(20),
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
    marginTop: 16,
  },
  logoutText: {
    fontSize: scaleFont(16),
  },
});
