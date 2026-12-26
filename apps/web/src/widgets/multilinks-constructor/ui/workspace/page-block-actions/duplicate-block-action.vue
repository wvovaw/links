<script setup lang="ts">
import { useConstructorStore } from "../../../model";
import ActionButton from "./action-button.vue";

defineProps<{
  blockId: string | null;
}>();

const constructorStore = useConstructorStore();
const { duplicateBlock } = constructorStore;
const { t } = useI18n();
</script>

<template>
  <ActionButton
    icon="i-lucide:copy"
    :label="t('constructor.blockActions.duplicate')"
    @click="duplicateBlock(blockId)"
  />
</template>
