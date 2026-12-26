<script setup lang="ts">
import { UIButton, UITooltip } from "@links/ui";
import { useKeyboardShortcut } from "~shared/lib/composables";

import { useConstructorStore } from "../../../model";

const { t } = useI18n();
const constructorStore = useConstructorStore();
const { canRedo, canUndo } = storeToRefs(constructorStore);
const { undo, redo } = constructorStore;

useKeyboardShortcut({ combination: { key: "Z", modifiers: ["Control"] }, handler: undo });
useKeyboardShortcut({ combination: { key: "Y", modifiers: ["Control"] }, handler: redo });
</script>

<template>
  <UITooltip attach-side="bottom">
    <template #trigger>
      <div class="flex items-center border border-line-strong">
        <UIButton
          icon="i-lucide:undo"
          variant="ghost"
          size="xs"
          :disabled="!canUndo"
          :aria-label="t('constructor.undo')"
          data-testid="constructor-undo"
          @click="undo"
        />
        <span class="h-4 w-px bg-line-strong" aria-hidden="true" />
        <UIButton
          icon="i-lucide:redo"
          variant="ghost"
          size="xs"
          :disabled="!canRedo"
          :aria-label="t('constructor.redo')"
          data-testid="constructor-redo"
          @click="redo"
        />
      </div>
    </template>
    <template #content>{{ t("constructor.history") }}</template>
  </UITooltip>
</template>
