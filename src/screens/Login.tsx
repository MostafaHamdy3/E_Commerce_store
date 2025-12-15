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
import { object, string } from "yup";

import InputIcon from "../components/common/InputIcon";
import { useTheme } from "../theme/ThemeContext";
import { Button } from "../components/common/Button";
import { useLoginMutation } from "../hooks/useLoginMutation";
import { useAuthSuccess } from "../hooks/useAuthSuccess";
import { authStyles } from "../utils/authStyles";
import Email from "../assets/svgs/email.svg";
import Password from "../assets/svgs/lock.svg";
import i18n from "../locales/i18n";
import { NavigationProp } from "../types/navigation";
import { isRTL } from "../utils/I18nUtils";

interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginProps {
  navigation: NavigationProp;
}

const INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
};

const Login = ({ navigation }: LoginProps) => {
  const { getThemeColor } = useTheme();
  const { handleAuthSuccess } = useAuthSuccess();
  const loginMutation = useLoginMutation();

  const rtl = isRTL();
  const loginSchema = object({
    email: string()
      .email(i18n.t('validation.invalidEmail'))
      .required(i18n.t('validation.thisFieldIsRequired')),
    password: string()
      .min(6, i18n.t('validation.moreThan6Chars'))
      .required(i18n.t('validation.thisFieldIsRequired')),
  });

  const handleLogin = async (
    values: LoginFormValues,
    actions: FormikHelpers<LoginFormValues>
  ): Promise<void> => {
    try {
      const response = await loginMutation.mutateAsync({
        email: values.email,
        password: values.password,
      });
      handleAuthSuccess(response);
      actions.resetForm();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : i18n.t("auth.loginFailed");
      actions.setStatus({ error: errorMessage });
    }
  };

  const goToSignup = (): void => {
    navigation.navigate("Signup");
  };

  return (
    <KeyboardAwareScrollView
      className="w-[100%] bg-bgScreen"
      bottomOffset={130}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 items-center pt-12">
        <Image
          source={require("../assets/logo.png")}
          className="w-48 h-48 mb-[-24px]"
        />
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.welcomeText}
        >
          {i18n.t("auth.welcome")}
        </Text>
        <Text
          className={`w-full text-center text-descColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.continueText}
        >
          {i18n.t("auth.loginToContinue")}
        </Text>
        <View className="w-[92%] mt-16 gap-3">
          <Formik
            initialValues={INITIAL_VALUES}
            validationSchema={loginSchema}
            onSubmit={handleLogin}
          >
            {(formikProps) => (
              <>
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
                  btnText={i18n.t("auth.login")}
                  onPress={formikProps.handleSubmit}
                  isLoading={loginMutation.isPending}
                  disabled={formikProps.isSubmitting}
                />
              </>
            )}
          </Formik>
          <View className='flex-row justify-center gap-2 mt-8'>
            <Text className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}>
              {i18n.t("auth.noAccount")}
            </Text>
            <TouchableOpacity onPress={goToSignup}>
              <Text className={`text-primaryColor ${rtl ? "font-arMd" : "font-enMd"}`}>
                {i18n.t("auth.signUp")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Login;
