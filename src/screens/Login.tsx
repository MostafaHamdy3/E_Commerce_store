import React, { useMemo } from "react";
import {
  I18nManager,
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
import { useLoginMutation } from "../hooks/useLoginMutation";
import { useAuthSuccess } from "../hooks/useAuthSuccess";
import { createLoginSchema } from "../utils/validationSchemas";
import { authStyles } from "../utils/authStyles";
import Email from "../assets/svgs/email.svg";
import Password from "../assets/svgs/lock.svg";
import i18n from "../locales/i18n";
import { RootStackParamList } from "../types/navigation";
import { isRTL } from "../utils/I18nUtils";

interface LoginFormValues {
  email: string;
  password: string;
}

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

interface LoginProps {
  navigation: LoginScreenNavigationProp;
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
  const loginSchema = useMemo(() => createLoginSchema(), []);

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
      className="w-[100%]"
      bottomOffset={20}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 bg-bgScreen items-center justify-center pb-36">
        <Image
          source={require("../assets/logo.png")}
          className="w-48 h-48 mb-[-24px]"
        />
        <Text
          className={`text-mainColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.welcomeText}
        >
          {i18n.t("auth.welcomeBack")}
        </Text>
        <Text
          className={`w-full text-center text-descColor ${rtl ? "font-arMd" : "font-enMd"}`}
          style={authStyles.continueText}
        >
          {i18n.t("auth.signInToAccount")}
        </Text>
        <View className="w-[92%] mt-12">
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
                <Text
                  className={`text-error mb-1 mx-2 ${rtl ? "font-arMd text-right" : "font-enMd text-left"}`}
                  style={authStyles.errorText}
                >
                  {formikProps.status?.error}
                </Text>
                <Button
                  btnText={i18n.t("auth.signIn")}
                  onPress={formikProps.handleSubmit}
                  isLoading={loginMutation.isPending}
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
              {i18n.t("auth.noAccount")}
            </Text>
            <TouchableOpacity onPress={goToSignup}>
              <Text
                className={`text-primaryColor ${rtl ? "font-arMd" : "font-enMd"}`}
              >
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
