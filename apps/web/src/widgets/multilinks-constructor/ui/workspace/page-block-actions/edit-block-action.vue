<script setup lang="ts">
import { UIDrawer } from "@links/ui";
import { VisuallyHidden } from "reka-ui";

import { BlockPropertiesEditor } from "../../block-properties-editor";
import ActionButton from "./action-button.vue";

defineProps<{
  blockId: string | null;
}>();

const { t } = useI18n();
</script>

<template>
  <UIDrawer.Root>
    <UIDrawer.Trigger as-child>
      <ActionButton icon="i-lucide:pencil" :label="t('constructor.blockActions.edit')" />
    </UIDrawer.Trigger>
    <UIDrawer.Content>
      <UIDrawer.Header>
        <UIDrawer.Title>Block Properties</UIDrawer.Title>
        <VisuallyHidden>
          <UIDrawer.Subtitle>Edit block properties</UIDrawer.Subtitle>
        </VisuallyHidden>
      </UIDrawer.Header>
      <BlockPropertiesEditor />
    </UIDrawer.Content>
  </UIDrawer.Root>
</template>
