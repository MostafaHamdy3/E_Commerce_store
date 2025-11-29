import React, { useMemo } from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Formik, FormikHelpers } from "formik";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import InputIcon from "../components/common/InputIcon";
import { useTheme } from "../theme/ThemeContext";
import { Button } from "../components/common/Button";
import { useSignupMutation } from "../hooks/useSignupMutation";
import { useAuthSuccess } from "../hooks/useAuthSuccess";
import { createSignupSchema } from "../utils/validationSchemas";
import { authStyles } from "../utils/authStyles";
import Email from "../assets/svgs/email.svg";
import Password from "../assets/svgs/lock.svg";
import User from "../assets/svgs/user.svg";
import i18n from "../locales/i18n";
import { RootStackParamList } from "../types/navigation";
import { isRTL } from "../utils/I18nUtils";

interface SignupFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type SignupScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Signup"
>;

interface SignupProps {
  navigation: SignupScreenNavigationProp;
}

const INITIAL_VALUES: SignupFormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export const Signup = ({ navigation }: SignupProps) => {
  const { getThemeColor } = useTheme();
  const { handleAuthSuccess } = useAuthSuccess();
  const signupMutation = useSignupMutation();

  const rtl = isRTL();
  const signupSchema = useMemo(() => createSignupSchema(), []);

  const handleSignup = async (
    values: SignupFormValues,
    actions: FormikHelpers<SignupFormValues>
  ): Promise<void> => {
    try {
      const response = await signupMutation.mutateAsync({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      handleAuthSuccess(response);
      actions.resetForm();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : i18n.t("auth.signupFailed");
      actions.setStatus({ error: errorMessage });
    }
  };

  const goToLogin = (): void => {
    navigation.navigate("Login");
  };

  return (
    <KeyboardAwareScrollView
      className="w-[100%] bg-bgScreen"
      bottomOffset={120}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="items-center justify-center pb-12">
        <Image
          source={require("../assets/logo.png")}
          className="w-48 h-48 mb-[-24px]"
        />
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.welcomeText}
        >
          {i18n.t("auth.createAccount")}
        </Text>
        <Text
          className={`w-full text-center text-descColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.continueText}
        >
          {i18n.t("auth.fillDetails")}
        </Text>
        <View className="w-[92%] mt-12">
          <Formik
            initialValues={INITIAL_VALUES}
            validationSchema={signupSchema}
            onSubmit={handleSignup}
          >
            {(formikProps) => (
              <>
                <InputIcon
                  escortSvg={<User color={getThemeColor("placeholder")} />}
                  placeholder={i18n.t("auth.fullName")}
                  value={formikProps.values.fullName}
                  onChangeText={formikProps.handleChange("fullName")}
                  onBlur={formikProps.handleBlur("fullName")}
                />
                <Text
                  className={`text-error mt-1 mx-2 ${rtl ? "font-arRg text-right" : "font-enRg text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.touched.fullName && formikProps.errors.fullName}
                </Text>
                <InputIcon
                  escortSvg={<Email color={getThemeColor("placeholder")} />}
                  placeholder={i18n.t("auth.email")}
                  value={formikProps.values.email}
                  onChangeText={formikProps.handleChange("email")}
                  onBlur={formikProps.handleBlur("email")}
                  keyboardType="email-address"
                />
                <Text
                  className={`text-error mt-1 mx-2 ${rtl ? "font-arRg text-right" : "font-enRg text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.touched.email && formikProps.errors.email}
                </Text>
                <InputIcon
                  escortSvg={<Password color={getThemeColor("placeholder")} />}
                  placeholder={i18n.t("auth.password")}
                  value={formikProps.values.password}
                  onChangeText={formikProps.handleChange("password")}
                  onBlur={formikProps.handleBlur("password")}
                  secureTextEntry
                />
                <Text
                  className={`text-error mt-1 mx-2 ${rtl ? "font-arRg text-right" : "font-enRg text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.touched.password && formikProps.errors.password}
                </Text>
                <InputIcon
                  escortSvg={<Password color={getThemeColor("placeholder")} />}
                  placeholder={i18n.t("auth.confirmPassword")}
                  value={formikProps.values.confirmPassword}
                  onChangeText={formikProps.handleChange("confirmPassword")}
                  onBlur={formikProps.handleBlur("confirmPassword")}
                  secureTextEntry
                />
                <Text
                  className={`text-error mt-1 mx-2 ${rtl ? "font-arRg text-right" : "font-enRg text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.touched.confirmPassword &&
                    formikProps.errors.confirmPassword}
                </Text>
                <Text
                  className={`text-error mb-1 mx-2 ${rtl ? "font-arMd text-right" : "font-enMd text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.status?.error}
                </Text>
                <Button
                  btnText={i18n.t("auth.signUp")}
                  onPress={formikProps.handleSubmit}
                  isLoading={signupMutation.isPending}
                  disabled={formikProps.isSubmitting}
                />
              </>
            )}
          </Formik>
          <View
            className={`${rtl ? "flex-row-reverse" : "flex-row"} gap-1 mt-6`}
          >
            <Text
              className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
            >
              {i18n.t("auth.haveAccount")}
            </Text>
            <TouchableOpacity onPress={goToLogin}>
              <Text
                className={`text-primaryColor ${rtl ? "font-arMd" : "font-enMd"}`}
              >
                {i18n.t("auth.signIn")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Signup;
