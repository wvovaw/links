import { safeParse } from "valibot";
import { describe, expect, it } from "vitest";

import { createSignInSchema, createSignUpSchema } from "./schema";

const translate = (key: string) => key;

describe("the auth schemas", () => {
  it("asks for the missing sign-in fields", () => {
    const result = safeParse(createSignInSchema(translate), { email: undefined, password: undefined });

    expect(result.issues?.map((issue) => issue.message)).toEqual([
      "auth.validation.emailRequired",
      "auth.validation.passwordRequired",
    ]);
  });

  it("checks the sign-in email and password length", () => {
    const result = safeParse(createSignInSchema(translate), { email: "bad", password: "short" });

    expect(result.issues?.map((issue) => issue.message)).toEqual([
      "auth.validation.emailInvalid",
      "auth.validation.passwordMin",
    ]);
  });

  it("asks for a matching confirmation on sign up", () => {
    const result = safeParse(createSignUpSchema(translate), {
      email: "user@example.com",
      username: "user",
      password: "password123",
      confirmPassword: "password456",
    });

    expect(result.issues?.map((issue) => issue.message)).toContain("auth.validation.passwordMismatch");
  });
});
