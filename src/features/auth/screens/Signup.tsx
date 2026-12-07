import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { type NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Formik, type FormikHelpers } from "formik";
import { object, string } from "yup";

import InputIcon from "../../../shared/components/common/InputIcon";
import { useTheme } from "../../../shared/theme/ThemeContext";
import { Button } from "../../../shared/components/common/Button";
import { useSignupMutation } from "../hooks/useSignupMutation";
import { useAuthSuccess } from "../hooks/useAuthSuccess";
import { authStyles } from "../utils/authStyles";
import Email from "../../../assets/svgs/email.svg";
import Password from "../../../assets/svgs/lock.svg";
import User from "../../../assets/svgs/user.svg";
import i18n from "../../../shared/i18n/i18n";
import { type RootStackParamList } from "../../../app/navigation/types";
import { isRTL } from "../../../shared/i18n/I18nUtils";

interface SignupFormValues {
  fullName: string;
  email: string;
  password: string;
}

type SignupScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Signup">;

interface SignupProps {
  navigation: SignupScreenNavigationProp;
}

const INITIAL_VALUES: SignupFormValues = {
  fullName: "",
  email: "",
  password: "",
};

export const Signup = ({ navigation }: SignupProps) => {
  const { getThemeColor } = useTheme();
  const { handleAuthSuccess } = useAuthSuccess();
  const signupMutation = useSignupMutation();

  const rtl = isRTL();
  const signupSchema = object({
    fullName: string().required(i18n.t("validation.thisFieldIsRequired")),
    email: string()
      .email(i18n.t("validation.invalidEmail"))
      .required(i18n.t("validation.thisFieldIsRequired")),
    password: string()
      .min(6, i18n.t("validation.moreThan6Chars"))
      .test("no-spaces", i18n.t("validation.noSpaces"), (value) => {
        return !value || !/\s/.test(value);
      })
      .test("password-rules", i18n.t("validation.passwordRules"), (value) => {
        if (!value) {
          return true;
        }
        const hasEnglish = /[a-zA-Z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasSymbol = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value);
        return hasEnglish && hasNumber && hasSymbol;
      })
      .required(i18n.t("validation.thisFieldIsRequired")),
  });

  const handleSignup = async (
    values: SignupFormValues,
    actions: FormikHelpers<SignupFormValues>,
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
      const errorMessage = error instanceof Error ? error.message : i18n.t("auth.signupFailed");
      actions.setStatus({ error: errorMessage });
    }
  };

  const goToLogin = (): void => {
    navigation.navigate("Login");
  };

  return (
    <KeyboardAwareScrollView
      className="w-[100%] bg-bgScreen"
      bottomOffset={130}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 bg-bgScreen items-center pt-8">
        <Image source={require("../../../assets/logo.png")} className="w-48 h-48 mb-[-24px]" />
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
        <View className="w-[92%] mt-12 gap-3">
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
                  className={`text-error mx-2 ${rtl ? "font-arRg" : "font-enRg"}`}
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
                  className={`text-error mx-2 ${rtl ? "font-arRg" : "font-enRg"}`}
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
                  className={`text-error mx-2 ${rtl ? "font-arRg" : "font-enRg"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.touched.password && formikProps.errors.password}
                </Text>
                <Text
                  className={`text-error mx-2 ${rtl ? "font-arMd" : "font-enMd"}`}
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
          <View className="flex-row justify-center gap-2 my-4">
            <Text className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}>
              {i18n.t("auth.haveAccount")}
            </Text>
            <TouchableOpacity onPress={goToLogin}>
              <Text className={`text-primaryColor ${rtl ? "font-arMd" : "font-enMd"}`}>
                {i18n.t("auth.login")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Signup;
