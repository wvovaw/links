<script setup lang="ts">
import type { VariantProps } from "cva";

import { cva } from "cva";
import { TagsInputRoot, type TagsInputRootEmits, type TagsInputRootProps, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, computed, provide } from "vue";

const tagsInputRootVariants = cva(
  "flex flex-wrap gap-2 items-center justify-start bg-field text-ink font-mono rounded-none border border-line-strong transition-[border-color,box-shadow] duration-150 motion-reduce:transition-none",
  {
    variants: {
      color: { piccolo: "ti-piccolo", hit: "ti-hit" },
      size: { sm: "px-2 py-1", md: "px-3 py-2", lg: "px-3 py-3" },
      fullWidth: { true: "w-full", false: "" },
    },
    defaultVariants: {
      color: "piccolo",
      size: "md",
    },
  },
);
type TagsInputRootVariants = VariantProps<typeof tagsInputRootVariants>;

const props = defineProps<
  TagsInputRootProps & {
    class?: HTMLAttributes["class"];
    color?: TagsInputRootVariants["color"];
    size?: TagsInputRootVariants["size"];
    fullWidth?: boolean;
  }
>();
const emits = defineEmits<TagsInputRootEmits>();

const delegatedProps = computed(() => {
  const { class: _, color: _co, size: _si, fullWidth: _fw, ...delegated } = props;
  return delegated;
});
const forwarded = useForwardPropsEmits(delegatedProps, emits);

provide("tagsInput", {
  size: props.size,
  color: props.color,
});
</script>

<template>
  <TagsInputRoot
    v-bind="forwarded"
    class="root"
    :class="[tagsInputRootVariants({ color, size, fullWidth }), props.class]"
    tabindex="-1"
  >
    <slot />
  </TagsInputRoot>
</template>

<style scoped>
.root:hover:where(:not(:focus-within, [data-disabled])) {
  border-color: var(--ink);
}
/* Focus: legacy piccolo/hit both resolve to the accent ring */
.root.ti-piccolo:focus,
.root.ti-piccolo:focus-visible,
.root.ti-piccolo:focus-within,
.root.ti-hit:focus,
.root.ti-hit:focus-visible,
.root.ti-hit:focus-within,
.root:focus-within {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}
.root[data-disabled] {
  opacity: var(--opacity-moon);
  cursor: not-allowed;
}
</style>
