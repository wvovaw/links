<script setup lang="ts">
defineProps<{
  icon: string;
  label: string;
}>();
</script>

<template>
  <button
    type="button"
    class="flex h-8 w-8 items-center justify-center border-r border-accent text-accent transition-colors duration-150 last:border-r-0 hover:bg-accent-soft focus-visible:(outline-solid outline-2 outline-offset-[-2px] outline-accent) motion-reduce:transition-none"
    :aria-label="label"
    :title="label"
  >
    <span :class="icon" class="h-3.5 w-3.5" aria-hidden="true" />
  </button>
</template>
