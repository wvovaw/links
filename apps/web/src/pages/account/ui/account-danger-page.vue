<script setup lang="ts">
import { UICard } from "@links/ui";

const { t } = useI18n();
</script>

<template>
  <UICard.Root class="border-danger!">
    <div class="flex items-center gap-2 border-b border-danger bg-accent-soft px-4 py-3">
      <span class="h-2 w-2 shrink-0 bg-danger" aria-hidden="true" />
      <h2 class="text-moon-14 font-semibold text-danger lowercase">{{ t("account.danger.title") }}</h2>
    </div>
    <div class="p-4">
      <p class="text-moon-12 text-muted">{{ t("account.danger.description") }}</p>
    </div>
  </UICard.Root>
</template>
