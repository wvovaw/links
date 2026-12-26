<script setup lang="ts">
import { UIFileUpload } from "@links/ui";

const props = defineProps<{
  /** absolute avatar url. Need for SSR */
  src?: string;
}>();
const avatar = defineModel<File | null>();

defineOptions({ inheritAttrs: false });

const { t } = useI18n();

const previewUrl = ref("");

function cleanup() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
}

function setPreview(file: File | null | undefined) {
  cleanup();
  previewUrl.value = file instanceof File ? URL.createObjectURL(file) : "";
}

if (import.meta.client) {
  watch(avatar, setPreview);
  onBeforeUnmount(() => {
    cleanup();
  });
}

// SSR friendly avatar src property
const avatarSrc = computed(() => {
  if (previewUrl.value) return previewUrl.value;
  if (avatar.value === null) return "";
  return props.src ?? "";
});

function openPickerFromKeyboard(event: KeyboardEvent) {
  (event.currentTarget as HTMLElement | null)?.click();
}
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <UIFileUpload.Root v-model="avatar" accept="image/*">
      <UIFileUpload.Dropzone v-slot="{ isOver }">
        <div
          class="grid h-36 w-36 cursor-pointer place-items-center overflow-hidden border border-dashed outline-none transition-colors duration-150 md:h-48 md:w-48"
          :class="
            isOver
              ? 'border-accent bg-accent-soft'
              : avatarSrc
                ? 'border-line-strong'
                : 'border-line-strong bg-field hover:border-accent'
          "
          role="button"
          tabindex="0"
          :aria-label="t('account.profile.avatar')"
          @keydown.enter.prevent="openPickerFromKeyboard"
          @keydown.space.prevent="openPickerFromKeyboard"
        >
          <img
            v-if="avatarSrc"
            :src="avatarSrc"
            class="h-full w-full object-cover"
            :alt="t('account.profile.avatarAlt')"
          />
          <span v-else class="i-lucide:camera h-10 w-10 text-muted" aria-hidden="true" />
        </div>
      </UIFileUpload.Dropzone>
      <UIFileUpload.Clear
        v-if="avatarSrc"
        class="cursor-pointer border-0 bg-transparent p-0 font-mono text-moon-12 text-muted underline underline-offset-4 outline-none transition-colors duration-150 hover:text-danger focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
      >
        {{ t("account.profile.avatarRemove") }}
      </UIFileUpload.Clear>
    </UIFileUpload.Root>
  </div>
</template>
