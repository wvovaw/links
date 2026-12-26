import {
  email as _email,
  instance,
  maxSize,
  mimeType,
  minLength,
  nullish,
  object,
  optional,
  pipe,
  string,
} from "valibot";

export const PROFILE_SETTINGS_VALIDATION_KEYS = [
  "account.validation.emailRequired",
  "account.validation.emailInvalid",
  "account.validation.usernameRequired",
  "account.validation.usernameMin",
  "account.validation.avatarType",
  "account.validation.avatarSize",
] as const;

type ValidationKey = (typeof PROFILE_SETTINGS_VALIDATION_KEYS)[number];

type Translate = (key: ValidationKey) => string;

const email = (t: Translate) =>
  optional(pipe(string(t("account.validation.emailRequired")), _email(t("account.validation.emailInvalid"))));

const username = (t: Translate) =>
  optional(pipe(string(t("account.validation.usernameRequired")), minLength(3, t("account.validation.usernameMin"))));

// NOTE: null means "remove the current avatar", undefined means "unchanged"
const avatar = (t: Translate) =>
  nullish(
    pipe(
      instance(File),
      mimeType(["image/jpeg", "image/jpg", "image/png"], t("account.validation.avatarType")),
      maxSize(1024 * 1024 * 5, t("account.validation.avatarSize")),
    ),
  );

export function createProfileSettingsSchema(t: Translate) {
  return object({
    email: email(t),
    username: username(t),
    avatar: avatar(t),
  });
}
