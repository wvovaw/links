<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <tr
    class="border-b border-line transition-colors duration-150 hover:bg-field data-[state=selected]:bg-accent-soft motion-reduce:transition-none"
    :class="props.class"
  >
    <slot />
  </tr>
</template>
