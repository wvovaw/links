<script setup lang="ts">
import type { BlockName } from "@links/blocks";

import { BLOCK_META } from "@links/blocks";

import { useConstructorStore } from "../../model";

const emit = defineEmits<{
  add: [];
  select: [id: string];
}>();

const { t, te } = useI18n();
const store = useConstructorStore();
const { blocks, selectedBlockId } = storeToRefs(store);

function blockLabel(name: BlockName) {
  const key = `blocks.${name}.label`;
  return te(key) ? t(key) : BLOCK_META[name].label;
}

function selectBlock(id: string) {
  store.selectBlock(id);
  emit("select", id);
}
</script>

<template>
  <nav class="flex min-h-0 flex-1 flex-col bg-surface" :aria-label="t('constructor.blocks')">
    <div class="flex shrink-0 items-center justify-between border-b border-line px-3 py-2">
      <span class="text-moon-10 text-muted lowercase">// {{ t("constructor.blocks") }}</span>
      <span class="font-mono text-moon-10 text-muted">
        {{ String(blocks.length).padStart(2, "0") }}
      </span>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto py-1">
      <p v-if="!blocks.length" class="px-3 py-4 text-moon-10 text-muted lowercase">
        {{ t("constructor.blocks.empty") }}
      </p>
      <button
        v-for="(block, index) of blocks"
        :key="block.id"
        type="button"
        class="flex h-[34px] w-full items-center gap-2 border-l-2 px-3 text-left text-moon-10 transition-colors duration-150 outline-none focus-visible:(outline-solid outline-2 outline-offset-[-2px] outline-accent)"
        :class="
          block.id === selectedBlockId
            ? 'border-accent bg-accent-soft text-ink'
            : 'border-transparent text-ink hover:bg-field'
        "
        :aria-current="block.id === selectedBlockId ? 'true' : undefined"
        :data-block-selected="block.id === selectedBlockId"
        data-testid="block-tree-row"
        @click="selectBlock(block.id)"
      >
        <span class="w-4 shrink-0 text-moon-9" :class="block.id === selectedBlockId ? 'text-accent' : 'text-muted'">
          {{ String(index + 1).padStart(2, "0") }}
        </span>
        <span
          :class="[BLOCK_META[block.name].icon, block.id === selectedBlockId ? 'text-accent' : 'text-muted']"
          class="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
        <span class="truncate lowercase">{{ blockLabel(block.name) }}</span>
      </button>
    </div>

    <div class="shrink-0 border-t border-line p-2">
      <button
        type="button"
        class="flex h-8 w-full items-center justify-center gap-1.5 border border-dashed border-line-strong text-moon-10 text-ink transition-colors duration-150 outline-none hover:(border-accent bg-accent-soft) focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
        data-testid="block-tree-add"
        @click="emit('add')"
      >
        <span class="i-lucide:plus h-3.5 w-3.5" aria-hidden="true" />
        <span class="lowercase">{{ t("constructor.addBlock") }}</span>
      </button>
    </div>
  </nav>
</template>
