<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui";

import { type VariantProps, cva } from "cva";
import { ProgressIndicator, ProgressRoot } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const progressRootVariants = cva("relative overflow-hidden w-full rounded-none bg-line", {
  variants: {
    size: { xs: "h-0.5", sm: "h-1", md: "h-2", lg: "h-3", xl: "h-4" },
  },
  defaultVariants: {
    size: "lg",
  },
});
const progressIndicatorVariants = cva(
  "h-full w-full flex-1 rounded-none transition-transform duration-150 motion-reduce:transition-none",
  {
    variants: {
      color: { piccolo: "bg-accent", hit: "bg-accent", roshi: "bg-success", chichi: "bg-danger", krillin: "bg-accent" },
    },
    defaultVariants: {
      color: "piccolo",
    },
  },
);
type ProgressRootVariants = VariantProps<typeof progressRootVariants>;
type ProgressIndicatorVariants = VariantProps<typeof progressIndicatorVariants>;

const props = withDefaults(
  defineProps<
    ProgressRootProps & {
      class?: HTMLAttributes["class"];
      size?: ProgressRootVariants["size"];
      color?: ProgressIndicatorVariants["color"];
    }
  >(),
  {
    modelValue: 0,
    max: 100,
  },
);

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});

/* With the indeterminate animation disabled, show a static partial bar instead of translating it offscreen. */
const indicatorStyle = computed(() =>
  props.modelValue == null
    ? { transform: "translateX(0) scaleX(0.4)" }
    : { transform: `translateX(-${100 - props.modelValue}%)` },
);
</script>

<template>
  <ProgressRoot :class="[progressRootVariants({ size }), props.class]" v-bind="delegatedProps">
    <ProgressIndicator class="indicator" :class="progressIndicatorVariants({ color })" :style="indicatorStyle" />
  </ProgressRoot>
</template>

<style scoped>
.indicator {
  transform-origin: 0% 50%;
}
@media (prefers-reduced-motion: no-preference) {
  .indicator[data-state="indeterminate"]:not([data-value="0"]) {
    animation: progress-bar-indeterminate 1s linear infinite;
  }
}
@keyframes progress-bar-indeterminate {
  0% {
    transform: translateX(0) scaleX(0);
  }
  40% {
    transform: translateX(0) scaleX(0.4);
  }
  100% {
    transform: translateX(100%) scaleX(0.5);
  }
}
</style>
