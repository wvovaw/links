import { email as _email, check, forward, minLength, object, pipe, string } from "valibot";

export const AUTH_VALIDATION_KEYS = [
  "auth.validation.emailRequired",
  "auth.validation.emailInvalid",
  "auth.validation.usernameRequired",
  "auth.validation.usernameMin",
  "auth.validation.passwordRequired",
  "auth.validation.passwordMin",
  "auth.validation.confirmPasswordRequired",
  "auth.validation.passwordMismatch",
] as const;

type ValidationKey = (typeof AUTH_VALIDATION_KEYS)[number];

type Translate = (key: ValidationKey) => string;

const email = (t: Translate) =>
  pipe(string(t("auth.validation.emailRequired")), _email(t("auth.validation.emailInvalid")));

const username = (t: Translate) =>
  pipe(string(t("auth.validation.usernameRequired")), minLength(3, t("auth.validation.usernameMin")));

const password = (t: Translate) =>
  pipe(string(t("auth.validation.passwordRequired")), minLength(8, t("auth.validation.passwordMin")));

export function createSignUpSchema(t: Translate) {
  return pipe(
    object({
      email: email(t),
      username: username(t),
      password: password(t),
      confirmPassword: string(t("auth.validation.confirmPasswordRequired")),
    }),
    forward(
      check(({ password: pwd, confirmPassword }) => pwd === confirmPassword, t("auth.validation.passwordMismatch")),
      ["confirmPassword"],
    ),
  );
}

export function createSignInSchema(t: Translate) {
  return object({
    email: email(t),
    password: password(t),
  });
}
