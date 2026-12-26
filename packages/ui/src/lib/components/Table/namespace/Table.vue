<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div class="relative w-full overflow-auto">
    <table class="w-full caption-bottom font-mono text-moon-14 text-ink" :class="props.class">
      <slot />
    </table>
  </div>
</template>
