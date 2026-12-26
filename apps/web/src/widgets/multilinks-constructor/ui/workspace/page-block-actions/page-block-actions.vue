<script setup lang="ts">
import { useConstructorStore } from "../../../model";
import { useConstructorData } from "../../../model/provider";
import DuplicateBlock from "./duplicate-block-action.vue";
import EditBlock from "./edit-block-action.vue";
import RemoveBlock from "./remove-block-action.vue";

const constructorStore = useConstructorStore();
const { selectedBlockId } = storeToRefs(constructorStore);

const { isMobile } = useConstructorData();
</script>

<template>
  <div class="absolute -top-3 right-2 z-10 flex border border-accent bg-surface">
    <EditBlock v-if="isMobile" :block-id="selectedBlockId" />
    <DuplicateBlock :block-id="selectedBlockId" />
    <RemoveBlock :block-id="selectedBlockId" />
  </div>
</template>
