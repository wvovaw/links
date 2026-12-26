<script setup lang="ts">
import { UICard, UISkeleton } from "@links/ui";
</script>

<template>
  <UICard.Root>
    <div class="flex items-center gap-2 border-b border-line p-5">
      <UISkeleton class="h-2 w-2" />
      <UISkeleton class="h-5 w-36" />
    </div>
    <div class="p-5">
      <section class="flex flex-col-reverse gap-6 sm:flex-row sm:gap-8">
        <div class="flex flex-1 flex-col gap-4">
          <div>
            <UISkeleton class="mb-2 h-4 w-16" />
            <UISkeleton class="h-10 w-full" />
          </div>
          <div>
            <UISkeleton class="mb-2 h-4 w-24" />
            <UISkeleton class="h-10 w-full" />
          </div>
        </div>
        <div class="flex flex-col sm:w-48 sm:shrink-0">
          <UISkeleton class="mb-2 h-4 w-24" />
          <UISkeleton class="h-36 w-36 md:h-48 md:w-48" />
          <UISkeleton class="mt-2 h-4 w-24" />
        </div>
      </section>
    </div>
    <div class="flex items-center gap-2 border-t border-line bg-field px-5 py-4">
      <UISkeleton class="h-10 w-20" />
      <UISkeleton class="h-10 w-20" />
    </div>
  </UICard.Root>
</template>
