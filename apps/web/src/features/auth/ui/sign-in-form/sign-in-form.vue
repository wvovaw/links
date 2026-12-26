<script setup lang="ts">
import { UIButton, UIForm, UIInput, useToast } from "@links/ui";
import { toTypedSchema } from "@vee-validate/valibot";
import { useForm } from "vee-validate";

import { useAuth } from "../../model";
import { createSignInSchema } from "../../model/schema";

const { t } = useI18n();
const { push } = useRouter();
const { toast } = useToast();
const { login } = useAuth();

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: computed(() => toTypedSchema(createSignInSchema(t))),
});

const onSubmit = handleSubmit(async (data) => {
  try {
    const email = data.email;
    const password = data.password;

    await login({ email, password });

    push("/links");
  } catch (e: unknown) {
    if (e instanceof Error) showError(e.message);
  }
});

const signInError = ref(false);
const { start: setSignInError } = useTimeoutFn(() => {
  signInError.value = false;
}, 3000);

function showError(message: string) {
  toast({
    title: t("auth.signIn.errorTitle"),
    content: message,
    variant: "error",
  });
  signInError.value = true;
  setSignInError();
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
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="password">
      <UIForm.Item>
        <UIForm.Label>{{ t("auth.fields.password") }}</UIForm.Label>
        <UIForm.Control>
          <UIInput
            type="password"
            autocomplete="current-password"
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
      :animation="signInError ? 'error' : null"
    >
      {{ t("auth.signIn.submit") }}
    </UIButton>
  </form>
</template>
