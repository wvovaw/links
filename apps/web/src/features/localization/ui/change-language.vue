<!-- TODO: use browserDetected language on first app load; Set prefered language cookie on change; -->
<script setup lang="ts">
import type { AcceptableValue } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { UIRichSelect } from "@links/ui";

const { locale, locales, setLocale, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const router = useRouter();

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const currentLanguage = computed(() => locales.value.find((l) => l.code === locale.value)?.name ?? locale.value);

function onChangeLocale(newLocale: AcceptableValue) {
  setLocale(String(newLocale) as "en" | "ru");
  router.replace(switchLocalePath(locale.value));
}
</script>

<template>
  <UIRichSelect.Root :model-value="locale" @update:model-value="onChangeLocale">
    <UIRichSelect.Trigger
      :class="props.class"
      size="sm"
      :aria-label="`${t('shell.language')}: ${currentLanguage}`"
      :title="`${t('shell.language')}: ${currentLanguage}`"
      class="w-auto! pe-7! text-moon-12!"
    >
      <span class="flex items-center gap-1.5">
        <span class="i-lucide:languages h-4 w-4 text-muted" aria-hidden="true" />
        <span class="hidden sm:inline">{{ currentLanguage }}</span>
      </span>
    </UIRichSelect.Trigger>
    <UIRichSelect.Content class="min-w-32">
      <UIRichSelect.Item v-for="l of locales" :key="l.code" :value="l.code">
        {{ l.name }}
      </UIRichSelect.Item>
    </UIRichSelect.Content>
  </UIRichSelect.Root>
</template>
