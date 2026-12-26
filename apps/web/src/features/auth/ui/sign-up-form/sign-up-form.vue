<script setup lang="ts">
import { UIButton, UIForm, UIInput, useToast } from "@links/ui";
import { toTypedSchema } from "@vee-validate/valibot";
import { useForm } from "vee-validate";

import { useAuth } from "../../model";
import { createSignUpSchema } from "../../model/schema";

const { t } = useI18n();
const { push } = useRouter();
const { toast } = useToast();
const { login, register } = useAuth();

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: computed(() => toTypedSchema(createSignUpSchema(t))),
});

const onSubmit = handleSubmit(async (data) => {
  try {
    const email = data.email;
    const username = data.username;
    const password = data.password;

    await register({ email, username, password });
    await login({ email, password });

    push("/links");
  } catch (e: unknown) {
    if (e instanceof Error) showError(e.message);
  }
});

const signUpError = ref(false);
const { start: setSignUpError } = useTimeoutFn(() => {
  signUpError.value = false;
}, 3000);

function showError(message: string) {
  toast({
    title: t("auth.signUp.errorTitle"),
    content: message,
    variant: "error",
  });
  signUpError.value = true;
  setSignUpError();
}
</script>

<template>
  <form class="flex w-full flex-col gap-4" @submit.prevent="onSubmit">
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="email">
      <UIForm.Item>
        <UIForm.Label>{{ t("auth.fields.email") }}</UIForm.Label>
        <UIForm.Control>
          <UIInput
            type="email"
            autocomplete="email"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            full-width
          />
        </UIForm.Control>
        <UIForm.ErrorMessage />
      </UIForm.Item>
    </UIForm.Field>
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="username">
      <UIForm.Item>
        <UIForm.Label>{{ t("auth.fields.username") }}</UIForm.Label>
        <UIForm.Control>
          <UIInput
            type="text"
            autocomplete="username"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            full-width
          />
        </UIForm.Control>
        <UIForm.ErrorMessage />
      </UIForm.Item>
    </UIForm.Field>
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="password">
      <UIForm.Item>
        <UIForm.Label>{{ t("auth.fields.password") }}</UIForm.Label>
        <UIForm.Control>
          <UIInput
            type="password"
            autocomplete="new-password"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            full-width
          />
        </UIForm.Control>
        <UIForm.ErrorMessage />
      </UIForm.Item>
    </UIForm.Field>
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="confirmPassword">
      <UIForm.Item>
        <UIForm.Label>{{ t("auth.fields.repeatPassword") }}</UIForm.Label>
        <UIForm.Control>
          <UIInput
            type="password"
            autocomplete="new-password"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            full-width
          />
        </UIForm.Control>
        <UIForm.ErrorMessage />
      </UIForm.Item>
    </UIForm.Field>
    <UIButton
      type="submit"
      size="lg"
      full-width
      class="mt-1"
      :loading="isSubmitting"
      :disabled="isSubmitting"
      :animation="signUpError ? 'error' : null"
    >
      {{ t("auth.signUp.submit") }}
    </UIButton>
  </form>
</template>
