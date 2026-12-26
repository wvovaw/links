<script setup lang="ts">
import InsertBlockButton from "./insert-block-button.vue";
import PageBlockActions from "./page-block-actions/page-block-actions.vue";

interface IPageBlockProps {
  isSelected: boolean;
  /** A block its schedule hides stays in the constructor — dimmed and badged — so it can be edited. */
  isHidden: boolean;
  /** The position this block has in the page: the insert marker above it inserts here. */
  index: number;
  /** Only the last block offers a marker below itself, which is how a page is appended to. */
  isLast: boolean;
  /** The block name shown in the selected-block technical label. */
  label?: string;
}
defineProps<IPageBlockProps>();

defineEmits<{
  select: [];
  insert: [index: number];
}>();

/**
 * The constructor shows the page, it never follows it: a stored link must not navigate the editor away
 * with unsaved changes. A block whose content rises above the overlay is what makes this necessary.
 */
function cancelLinkNavigation(event: MouseEvent) {
  if ((event.target as HTMLElement | null)?.closest("a")) event.preventDefault();
}
</script>

<template>
  <div
    class="group relative flex"
    :data-block-selected="isSelected"
    :data-block-hidden="isHidden"
    @click.capture="cancelLinkNavigation"
  >
    <InsertBlockButton edge="top" @insert="$emit('insert', index)" />
    <InsertBlockButton v-if="isLast" edge="bottom" @insert="$emit('insert', index + 1)" />
    <Transition
      appear
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      enter-active-class="transition-opacity duration-150 ease-in motion-reduce:transition-none"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
      leave-active-class="transition-opacity duration-150 ease-in motion-reduce:transition-none"
    >
      <PageBlockActions v-if="isSelected" />
    </Transition>
    <div
      class="absolute box-border h-full w-full outline-2 outline-offset-4 outline-dashed transition-colors duration-150 motion-reduce:transition-none"
      :class="{
        'outline-accent': isSelected,
        'outline-transparent': !isSelected,
      }"
      data-testid="page-block"
      @click.stop="$emit('select')"
    >
      <template v-if="isSelected">
        <span
          class="pointer-events-none absolute -top-2 -left-2 h-2 w-2 border-t border-l border-accent"
          aria-hidden="true"
        />
        <span
          class="pointer-events-none absolute -right-2 -bottom-2 h-2 w-2 border-r border-b border-accent"
          aria-hidden="true"
        />
        <span
          class="pointer-events-none absolute -top-6 left-0 border border-accent bg-surface px-1 font-mono text-[9px] leading-[14px] font-medium text-accent lowercase"
        >
          {{ String(index + 1).padStart(2, "0") }}<template v-if="label"> / {{ label.toLowerCase() }}</template>
        </span>
      </template>
      <span
        v-if="isHidden"
        class="absolute top-1 left-1 inline-grid h-5 w-5 place-items-center border border-line-strong bg-surface text-muted"
        data-testid="page-block-hidden-badge"
        role="img"
        aria-label="Hidden"
      >
        <span class="i-lucide:eye-off h-3 w-3" aria-hidden="true" />
      </span>
    </div>
    <div class="w-full" :class="{ 'opacity-40': isHidden }">
      <slot />
    </div>
  </div>
</template>
