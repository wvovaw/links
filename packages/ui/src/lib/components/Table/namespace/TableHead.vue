<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <th
    class="h-10 px-4 text-left align-middle font-mono text-moon-12 font-medium text-muted [&:has([role=checkbox])]:pr-0"
    :class="props.class"
  >
    <slot />
  </th>
</template>
