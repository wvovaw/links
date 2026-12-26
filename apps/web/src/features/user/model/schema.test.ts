import { safeParse } from "valibot";
import { describe, expect, it } from "vitest";

import { createProfileSettingsSchema } from "./schema";

const translate = (key: string) => key;

describe("the profile settings schema", () => {
  it("checks the email and username messages", () => {
    const result = safeParse(createProfileSettingsSchema(translate), {
      email: "bad",
      username: "ab",
      avatar: undefined,
    });

    expect(result.issues?.map((issue) => issue.message)).toEqual([
      "account.validation.emailInvalid",
      "account.validation.usernameMin",
    ]);
  });
});
