<script lang="ts" setup>
import type { HtmlHTMLAttributes } from "vue";

const props = defineProps<{
  class?: HtmlHTMLAttributes["class"];
}>();
</script>

<template>
  <div class="grid gap-1.5 border-b border-line bg-field pb-3 text-center sm:text-left" :class="props.class">
    <slot />
  </div>
</template>
