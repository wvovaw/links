<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { SelectIcon, SelectTrigger, type SelectTriggerProps, useForwardProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const selectTriggerVariants = cva(
  "select-none relative flex items-center justify-between gap-2 w-full bg-field text-ink font-mono border border-line-strong rounded-none transition-[border-color,box-shadow] duration-150 focus:outline-none motion-reduce:transition-none",
  {
    variants: {
      color: { piccolo: "rs-piccolo", hit: "rs-hit" },
      size: {
        sm: "h-8 py-1 px-2 text-moon-14",
        md: "h-10 py-2 px-3 text-moon-14",
        lg: "h-12 p-3 text-moon-16",
      },
      disabled: { true: "", false: "" },
    },
    compoundVariants: [],
    defaultVariants: {
      size: "md",
      color: "piccolo",
    },
  },
);
const arrowVariants = cva("i-lucide:chevron-down", {
  variants: {
    size: {
      sm: "absolute top-1/2 end-3 -translate-y-1/2 z-5 pointer-events-none text-muted flex-shrink-0 transition-transform text-moon-16",
      md: "absolute top-1/2 end-3 -translate-y-1/2 z-5 pointer-events-none text-muted flex-shrink-0 transition-transform text-moon-16",
      lg: "absolute top-1/2 end-3 -translate-y-1/2 z-5 pointer-events-none text-muted flex-shrink-0 transition-transform text-moon-16",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
type SelectTriggerVariants = VariantProps<typeof selectTriggerVariants>;

const props = withDefaults(
  defineProps<
    SelectTriggerProps & {
      class?: HTMLAttributes["class"];
      color?: SelectTriggerVariants["color"];
      size?: SelectTriggerVariants["size"];
    }
  >(),
  {
    color: "piccolo",
    size: "md",
  },
);

const delegatedProps = computed(() => {
  const { class: _, color: _co, size: _si, ...delegated } = props;
  return delegated;
});
const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
  <SelectTrigger
    v-bind="forwardedProps"
    class="trigger"
    :class="[selectTriggerVariants({ color, size, disabled }), props.class]"
  >
    <span class="flex w-full flex-col items-start text-start overflow-hidden">
      <slot />
    </span>
    <SelectIcon as-child>
      <span :class="arrowVariants({ size })" />
    </SelectIcon>
  </SelectTrigger>
</template>

<style scoped>
.trigger:hover:where(:not(:disabled, :focus, [data-state="open"])) {
  border-color: var(--ink);
}
/* Focus and open: legacy piccolo/hit both resolve to the accent ring */
.rs-piccolo:focus,
.rs-piccolo:focus-visible,
.rs-piccolo[data-state="open"],
.rs-hit:focus,
.rs-hit:focus-visible,
.rs-hit[data-state="open"],
.trigger:focus,
.trigger:focus-visible,
.trigger[data-state="open"] {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}
.trigger:disabled {
  opacity: var(--opacity-moon);
  background: var(--canvas);
  cursor: not-allowed;
}
/* Error state (kept after focus so it wins) */
.trigger[aria-invalid="true"],
.trigger[aria-invalid="true"]:focus,
.trigger[aria-invalid="true"]:focus-visible {
  border-color: var(--danger);
  box-shadow: 0 0 0 1px var(--danger);
}
</style>
