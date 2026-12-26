<script setup lang="ts">
import { useConstructorStore } from "../../../model";
import ActionButton from "./action-button.vue";

defineProps<{
  blockId: string | null;
}>();

const constructorStore = useConstructorStore();
const { removeBlock } = constructorStore;
const { t } = useI18n();
</script>

<template>
  <ActionButton icon="i-lucide:trash" :label="t('constructor.blockActions.remove')" @click="removeBlock(blockId)" />
</template>
