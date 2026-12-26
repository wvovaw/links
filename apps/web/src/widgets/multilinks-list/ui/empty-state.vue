<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <div class="flex flex-col items-center gap-3 py-6 text-center">
    <span class="grid size-10 place-content-center border border-line-strong bg-field text-muted" aria-hidden="true">
      <span class="i-lucide:link size-5" />
    </span>
    <h2 class="text-moon-14 font-semibold">{{ t("links.empty.title") }}</h2>
    <slot />
  </div>
</template>
