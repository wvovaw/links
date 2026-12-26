<script setup lang="ts">
import type { BlockName } from "@links/blocks";

import { UIScrollArea, UISheet } from "@links/ui";
import { PhoneMockup } from "~shared/ui/phone-mockup";

import { useConstructorStore } from "../../model";
import { useConstructorData } from "../../model/provider";
import { BlocksList } from "../blocks-list";
import PageRenderer from "./page-renderer.vue";

const { isMobile, selectView } = useConstructorData();
const { addBlock } = useConstructorStore();
const { blocks } = storeToRefs(useConstructorStore());
const { t } = useI18n();

/* The gap a palette pick will insert into; the marker that was clicked sets it. */
const insertIndex = ref<number | null>(null);
const isPaletteOpen = ref(false);

function openPalette(index: number = blocks.value.length) {
  insertIndex.value = index;
  isPaletteOpen.value = true;
}

function insertBlock(name: BlockName) {
  addBlock(name, insertIndex.value ?? undefined);
  selectView("blocks");
  isPaletteOpen.value = false;
}

/* The block tree appends through the same sheet. */
defineExpose({ openPalette });
</script>

<template>
  <div class="relative h-full min-h-0 flex-auto">
    <UIScrollArea class="h-full" bar-class="rounded-none" thumb-class="bg-muted">
      <div class="canvas-grid grid min-h-full w-full place-content-center px-4 py-8">
        <PageRenderer v-if="isMobile" @insert="openPalette" />
        <PhoneMockup v-else>
          <PageRenderer @insert="openPalette" />
        </PhoneMockup>
      </div>
    </UIScrollArea>
    <UISheet.Root v-model:open="isPaletteOpen">
      <UISheet.Content side="left" class="flex flex-col gap-0! p-0!">
        <UISheet.Header class="shrink-0 border-b border-line px-3 py-2.5! pr-10! text-left">
          <UISheet.Title class="font-mono text-moon-12! font-semibold lowercase text-ink">
            {{ t("constructor.addBlock") }}
          </UISheet.Title>
          <UISheet.Subtitle class="font-mono text-moon-10! lowercase text-muted">
            {{ t("constructor.palette.subtitle") }}
          </UISheet.Subtitle>
        </UISheet.Header>
        <div class="min-h-0 flex-1 overflow-y-auto">
          <BlocksList @select="insertBlock" />
        </div>
      </UISheet.Content>
    </UISheet.Root>
  </div>
</template>

<style scoped>
.canvas-grid {
  background-color: var(--canvas);
  background-image: radial-gradient(color-mix(in srgb, var(--ink) 16%, transparent) 1px, transparent 1px);
  background-size: 14px 14px;
}
</style>
