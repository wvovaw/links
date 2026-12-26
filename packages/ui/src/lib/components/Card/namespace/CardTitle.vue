<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <h5 class="text-moon-18 font-semibold leading-tight" :class="props.class">
    <slot />
  </h5>
</template>
