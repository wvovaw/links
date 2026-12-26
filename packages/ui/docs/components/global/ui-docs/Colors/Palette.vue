<script setup lang="ts">
const groups = [
  { title: "Surfaces", swatches: ["bg-canvas", "bg-surface", "bg-field"] },
  { title: "Ink and lines", swatches: ["bg-ink", "bg-muted", "bg-line", "bg-line-strong"] },
  { title: "Accent and status", swatches: ["bg-accent", "bg-accent-soft", "bg-success", "bg-danger", "bg-overlay"] },
];
</script>

<template>
  <div class="space-y-8">
    <section v-for="group in groups" :key="group.title" class="space-y-4">
      <h6>{{ group.title }}</h6>
      <div class="flex flex-wrap gap-5">
        <div
          v-for="swatch in group.swatches"
          :key="swatch"
          class="relative aspect-square w-32 border border-line rounded-none"
          :class="swatch"
        >
          <span
            class="absolute bottom-2 right-2 border border-line bg-surface px-2 py-1 font-mono text-moon-10 text-ink"
          >
            {{ swatch.replace("bg-", "") }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>
