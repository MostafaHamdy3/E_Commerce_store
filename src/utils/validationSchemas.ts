import { object, string, ref } from "yup";
import i18n from "../locales/i18n";

export const createLoginSchema = () =>
  object({
    email: string()
      .email(i18n.t("auth.invalidEmail"))
      .required(i18n.t("auth.required")),
    password: string()
      .min(6, i18n.t("auth.passwordMin"))
      .required(i18n.t("auth.required")),
  });

export const createSignupSchema = () =>
  object({
    fullName: string()
      .min(2, i18n.t("auth.fullNameMin"))
      .required(i18n.t("auth.required")),
    email: string()
      .email(i18n.t("auth.invalidEmail"))
      .required(i18n.t("auth.required")),
    password: string()
      .min(6, i18n.t("auth.passwordMin"))
      .required(i18n.t("auth.required")),
    confirmPassword: string()
      .oneOf([ref("password")], i18n.t("auth.passwordsNotMatch"))
      .required(i18n.t("auth.required")),
  });
