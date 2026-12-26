<script setup lang="ts">
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
  title: string;
  subtitle: string;
}>();
</script>

<template>
  <span class="block grow text-start text-ink overflow-hidden" :class="props.class">
    <span class="block text-ink text-moon-14">{{ title }}</span>
    <span class="flex text-muted text-moon-12">
      <span class="flex-1 truncate">{{ subtitle }}</span>
    </span>
  </span>
</template>
