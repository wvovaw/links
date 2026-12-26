<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div class="rounded-none border border-line bg-surface font-mono text-ink" :class="props.class">
    <slot />
  </div>
</template>
