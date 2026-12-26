<script setup lang="ts">
import { UIButton } from "@links/ui";
import { getThemeIcon, useThemeStore } from "~entities/ui-theme";

defineProps<{
  iconOnly?: boolean;
}>();

const themeStore = useThemeStore();
const { state } = storeToRefs(themeStore);
const { cycle } = themeStore;
const { t } = useI18n();

const icon = computed(() => getThemeIcon(state.value));
const label = computed(() => `${t("shell.theme")}: ${t(`shell.theme.${state.value}`)}`);
</script>

<template>
  <UIButton v-if="iconOnly" variant="ghost" size="sm" :icon="icon" :aria-label="label" :title="label" @click="cycle" />
  <UIButton v-else variant="ghost" size="sm" :icon="icon" :aria-label="label" @click="cycle">
    <span class="capitalize">{{ state }}</span>
  </UIButton>
</template>
