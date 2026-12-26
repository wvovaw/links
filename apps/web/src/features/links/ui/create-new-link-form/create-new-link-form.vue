<script setup lang="ts">
import { UIButton, UIForm, UIInsertInput, useToast } from "@links/ui";
import { toTypedSchema } from "@vee-validate/valibot";
import { useForm } from "vee-validate";

import createNewLinkAndName from "../../api/create-new-link-and-name";
import isLinkNameAvailable from "../../api/is-link-name-available";
import { createLinkSchema } from "../../model/schema";

const { t } = useI18n();
const { push } = useRouter();
const { toast } = useToast();

const { handleSubmit, setFieldError, isSubmitting } = useForm({ validationSchema: toTypedSchema(createLinkSchema) });

// Use memoized version of the request
const isLinkAvailableMem = useMemoize(isLinkNameAvailable);
onUnmounted(() => {
  isLinkAvailableMem.clear();
});

const onSubmit = handleSubmit(async (data) => {
  const available = await isLinkAvailableMem(data.slug);
  if (!available) {
    setFieldError("slug", t("links.form.slugTaken"));
    return;
  }

  try {
    const link = await createNewLinkAndName({ slug: data.slug, title: data.title });
    if (link) push(`/links/constructor/${link.id}`);
  } catch (e: unknown) {
    if (e instanceof Error) {
      toast({
        title: t("links.form.error"),
        content: e.message,
        variant: "error",
      });
    }
  }
});
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="slug">
      <UIForm.Item>
        <UIForm.Control>
          <UIInsertInput
            :label="t('links.form.slug.label')"
            :placeholder="t('links.form.slug.placeholder')"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            :disabled="isSubmitting"
          />
        </UIForm.Control>
        <UIForm.ErrorMessage v-show="errorMessage" />
        <UIForm.Description v-show="!errorMessage">{{ t("links.form.slug.description") }}</UIForm.Description>
      </UIForm.Item>
    </UIForm.Field>
    <UIForm.Field v-slot="{ componentField, errorMessage }" name="title">
      <UIForm.Item>
        <UIForm.Control>
          <UIInsertInput
            :label="t('links.form.title.label')"
            :placeholder="t('links.form.title.placeholder')"
            v-bind="componentField"
            :error="!!errorMessage"
            :error-message="errorMessage"
            :disabled="isSubmitting"
          />
        </UIForm.Control>
        <UIForm.ErrorMessage v-show="errorMessage" />
        <UIForm.Description v-show="!errorMessage">
          {{ t("links.form.title.description") }}
        </UIForm.Description>
      </UIForm.Item>
    </UIForm.Field>
    <UIButton type="submit" class="mt-1" full-width :loading="isSubmitting" icon-pos="right" :disabled="isSubmitting">
      {{ t("links.form.submit") }}
    </UIButton>
    <span class="text-center text-moon-10 text-muted">{{ t("links.form.hint") }}</span>
  </form>
</template>
