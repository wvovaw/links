<script setup lang="ts">
import type { BlockMeta, BlockName } from "@links/blocks";

import { blocksList } from "@links/blocks";
import { UIInput } from "@links/ui";
import { computed, ref } from "vue";
import { groupBy } from "~shared/lib/utils";

const emit = defineEmits<{ select: [name: BlockName] }>();

const { t, te } = useI18n();

const query = ref("");

function blockLabel(block: BlockMeta) {
  const key = `blocks.${block.name}.label`;
  return te(key) ? t(key) : block.label;
}

function categoryLabel(category: string) {
  const key = `constructor.palette.category.${category}`;
  return te(key) ? t(key) : category;
}

const filteredBlocks = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return blocksList;
  return blocksList.filter((block) =>
    [blockLabel(block), block.name, block.description, ...block.keywords].some((field) =>
      field.toLowerCase().includes(needle),
    ),
  );
});

const groupedBlocks = computed(() => Object.entries(groupBy<BlockMeta>(["category"])([...filteredBlocks.value])));

function selectBlock(block: BlockMeta) {
  emit("select", block.name);
}
</script>

<template>
  <div class="flex flex-col gap-3 p-3">
    <UIInput
      v-model="query"
      data-testid="blocks-search"
      full-width
      :placeholder="t('constructor.palette.search')"
      :aria-label="t('constructor.palette.search')"
    />
    <p v-if="!groupedBlocks.length" class="font-mono text-moon-11 text-muted lowercase">
      {{ t("constructor.palette.empty") }}
    </p>
    <section
      v-for="[category, blocks] of groupedBlocks"
      :key="category"
      data-testid="blocks-group"
      class="flex flex-col gap-1.5"
    >
      <div class="flex items-center justify-between border-b border-line pb-1">
        <span class="font-mono text-moon-10 text-muted lowercase">{{ categoryLabel(category) }}</span>
        <span class="font-mono text-moon-9 text-muted">{{ String(blocks.length).padStart(2, "0") }}</span>
      </div>
      <div class="grid grid-cols-2 gap-1.5">
        <button
          v-for="block of blocks"
          :key="block.name"
          type="button"
          data-testid="blocks-list-item"
          class="flex min-h-9 min-w-0 cursor-pointer items-center gap-2 rounded-none border border-line bg-field px-2 py-1.5 text-left font-mono text-moon-11 text-ink transition-colors duration-150 outline-none hover:(border-accent bg-accent-soft) focus-visible:(outline-solid outline-2 outline-offset-[-2px] outline-accent)"
          @click="selectBlock(block)"
        >
          <span :class="block.icon" class="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
          <span class="truncate lowercase">{{ blockLabel(block) }}</span>
        </button>
      </div>
    </section>
  </div>
</template>
