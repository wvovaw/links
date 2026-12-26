<script setup lang="ts">
import { UIButton, UICard, UIForm, UIInput, UITag, useToast } from "@links/ui";
import { toTypedSchema } from "@vee-validate/valibot";
import { useForm } from "vee-validate";
import { SessionModel } from "~entities/session";
import { ProfileApi } from "~shared/api/backend";
import { useConfirmation } from "~shared/ui/confirmation-dialog";

import { createProfileSettingsSchema } from "../model/schema";
import AvatarUpload from "./avatar-upload.vue";

const { t } = useI18n();
const { toast } = useToast();

const sessionStore = SessionModel.useSessionStore();
const { user } = storeToRefs(sessionStore);
const { refreshUserData } = sessionStore;

const remoteAvatarUrl = computed(() => user.value?.avatarUrl ?? "");

function initForm() {
  return {
    email: user.value?.email,
    username: user.value?.name,
    avatar: undefined,
  };
}

const {
  handleSubmit,
  handleReset,
  resetForm: reinitForm,
  isSubmitting,
  isFieldDirty,
  meta,
} = useForm({
  validationSchema: computed(() => toTypedSchema(createProfileSettingsSchema(t))),
  initialValues: initForm(),
});
const isFormValidAndDirty = computed(() => meta.value.valid && meta.value.dirty);

const resetForm = handleReset;
const submitForm = handleSubmit(async (values) => {
  try {
    if (isFieldDirty("username") && values.username) await ProfileApi.updateName({ name: values.username });

    if (isFieldDirty("avatar")) {
      if (values.avatar) await ProfileApi.updateAvatar({ file: values.avatar });
      else await ProfileApi.removeAvatar();
    }

    toast({
      title: t("account.profile.savedTitle"),
      content: t("account.profile.savedContent"),
      variant: "success",
    });
    await refreshUserData();
  } catch (e: unknown) {
    if (e instanceof Error) showError(e.message);
  }
});

// Set initial values after store finished the api calls
const isFormInitialized = ref(false);

sessionStore.$subscribe(() => {
  if (isFormInitialized.value) return;
  isFormInitialized.value = true;
  reinitForm({ values: initForm() });
});

function showError(message: string) {
  toast({
    title: t("account.profile.errorTitle"),
    content: message,
    variant: "error",
  });
}

onBeforeRouteLeave(async () => {
  if (isFormValidAndDirty.value) {
    const { createConfirmation } = useConfirmation();

    const confirmation = createConfirmation({
      title: t("account.profile.leaveTitle"),
      subtitle: t("account.profile.leaveSubtitle"),
      content: t("account.profile.leaveContent"),
    });

    const { isCanceled } = await confirmation();

    if (isCanceled) return false;
    else return true;
  }
  return true;
});
</script>

<template>
  <UICard.Root>
    <div class="flex items-center gap-2 border-b border-line p-5">
      <span class="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
      <h2 class="text-moon-18 font-semibold">{{ t("account.profile.title") }}</h2>
    </div>
    <div class="p-5">
      <form>
        <section class="flex flex-col-reverse gap-6 sm:flex-row sm:gap-8">
          <div class="flex flex-1 flex-col gap-4">
            <UIForm.Field v-slot="{ componentField }" name="username">
              <UIForm.Item>
                <UIForm.Label>{{ t("account.profile.username") }}</UIForm.Label>
                <UIForm.Control>
                  <UIInput v-bind="componentField" full-width />
                </UIForm.Control>
                <UIForm.ErrorMessage />
              </UIForm.Item>
            </UIForm.Field>
            <UIForm.Field v-slot="{ componentField }" name="email">
              <UIForm.Item>
                <UIForm.Label>
                  <span class="inline-flex items-center gap-2">
                    {{ t("account.profile.email") }}
                    <UITag
                      v-if="!user?.emailVerification"
                      variant="outline"
                      class="border-accent! text-accent!"
                      size="xs"
                    >
                      {{ t("account.profile.emailUnconfirmed") }}
                    </UITag>
                  </span>
                </UIForm.Label>
                <UIForm.Control>
                  <UIInput type="email" v-bind="componentField" full-width disabled />
                </UIForm.Control>
                <UIForm.ErrorMessage />
              </UIForm.Item>
            </UIForm.Field>
          </div>
          <div class="flex flex-col sm:w-48 sm:shrink-0">
            <UIForm.Field v-slot="{ componentField }" name="avatar">
              <UIForm.Item>
                <UIForm.Label>{{ t("account.profile.avatar") }}</UIForm.Label>
                <UIForm.Control>
                  <AvatarUpload v-bind="componentField" :src="remoteAvatarUrl" />
                </UIForm.Control>
                <UIForm.ErrorMessage />
              </UIForm.Item>
            </UIForm.Field>
          </div>
        </section>
      </form>
    </div>
    <div class="flex flex-wrap items-center gap-2 border-t border-line bg-field px-5 py-4">
      <UIButton :disabled="!isFormValidAndDirty || isSubmitting" :loading="isSubmitting" @click="submitForm">
        {{ t("account.profile.save") }}
      </UIButton>
      <UIButton variant="outline" @click="resetForm">{{ t("account.profile.reset") }}</UIButton>
    </div>
  </UICard.Root>
</template>
