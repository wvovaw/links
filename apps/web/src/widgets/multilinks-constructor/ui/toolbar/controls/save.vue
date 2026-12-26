<script setup lang="ts">
import { UIButton, UITooltip } from "@links/ui";

import { useConstructorStore } from "../../../model";

const { t } = useI18n();
const store = useConstructorStore();
const { saveCurrentState } = store;
const isDirty = computed(() => store.hasUnsavedChanges());
</script>

<template>
  <UITooltip attach-side="bottom">
    <template #trigger>
      <UIButton
        icon="i-lucide:save"
        variant="fill"
        size="sm"
        :disabled="!isDirty"
        :aria-label="t('constructor.save')"
        data-testid="constructor-save"
        @click="saveCurrentState"
      >
        <span class="hidden lowercase sm:inline">{{ t("constructor.save") }}</span>
      </UIButton>
    </template>
    <template #content>{{ t("constructor.saveChanges") }}</template>
  </UITooltip>
</template>
