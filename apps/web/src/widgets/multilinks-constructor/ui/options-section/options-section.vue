<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>

<template>
  <section class="px-3 py-3">
    <h3 class="border-b border-line pb-2 font-mono text-moon-10 font-semibold text-muted lowercase">
      {{ title }}
    </h3>
    <div class="flex w-full flex-col gap-3 pt-3">
      <slot />
    </div>
  </section>
</template>
