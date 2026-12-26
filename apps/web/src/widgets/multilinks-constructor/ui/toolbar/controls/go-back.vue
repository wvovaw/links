<script setup lang="ts">
import { UIButton, UITooltip } from "@links/ui";

const { t } = useI18n();
</script>

<template>
  <UITooltip attach-side="bottom">
    <template #trigger>
      <NuxtLinkLocale to="links" :aria-label="t('constructor.back')" data-testid="constructor-back">
        <UIButton icon="i-lucide:arrow-left" variant="ghost" size="sm" as="span" />
      </NuxtLinkLocale>
    </template>
    <template #content>{{ t("constructor.back") }}</template>
  </UITooltip>
</template>
