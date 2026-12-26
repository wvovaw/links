<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui";

import { type VariantProps, cva } from "cva";
import { ProgressIndicator, ProgressRoot } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const progressRootVariants = cva("", {
  variants: {
    size: { xs: "w-4 h-4", sm: "w-6 h-6", md: "w-8 h-8", lg: "w-10 h-10", xl: "w-12 h-12" },
  },
  defaultVariants: {
    size: "lg",
  },
});
const progressIndicatorVariants = cva("", {
  variants: {
    color: {
      piccolo: "stroke-accent",
      hit: "stroke-accent",
      roshi: "stroke-success",
      chichi: "stroke-danger",
      krillin: "stroke-accent",
    },
  },
  defaultVariants: {
    color: "piccolo",
  },
});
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
    max: 100,
  },
);

const delegatedProps = computed(() => {
  const { class: _, color: _co, size: _si, ...delegated } = props;
  return delegated;
});

const rad = 46.46;
const sdo = computed(() => {
  /* With the indeterminate animation disabled, show a static partial arc instead of a hidden one. */
  if (props.modelValue == null) return 289.027 * 0.7;
  if (props.modelValue === 0) return 289.027;
  return ((props.max - props.modelValue) / 100) * Math.PI * (rad * 2);
});
</script>

<template>
  <ProgressRoot :class="[progressRootVariants({ size }), props.class]" v-bind="delegatedProps" as-child>
    <svg viewBox="0 0 100 100">
      <path
        stroke-linecap="round"
        d="M 50,50 m 0,-46 a 46,46 0 1 1 0,92 a 46,46 0 1 1 0,-92"
        class="background stroke-[0.5rem] stroke-line"
        style="stroke-dasharray: 289.027px, 289.027px; stroke-dashoffset: 0px; fill-opacity: 0"
      />
      <ProgressIndicator as-child>
        <path
          stroke-linecap="round"
          d="M 50,50 m 0,-46 a 46,46 0 1 1 0,92 a 46,46 0 1 1 0,-92"
          class="progress stroke-[0.5rem] rtl:-scale-x-100 rtl:translate-x-full transition-[stroke-dashoffset] duration-150 ease-in-out motion-reduce:transition-none"
          :class="progressIndicatorVariants({ color })"
          :style="{ 'stroke-dasharray': '289.027px, 289.027px', 'fill-opacity': '0', 'stroke-dashoffset': sdo }"
        />
      </ProgressIndicator>
    </svg>
  </ProgressRoot>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  svg[data-state="indeterminate"]:not([data-value="0"]) {
    animation: progress-indeterminate 2s linear infinite;
  }
  path[data-state="indeterminate"]:not([data-value="0"]) {
    animation: progress-bar-indeterminate 2s ease-in-out infinite;
  }
}
@keyframes progress-indeterminate {
  100% {
    transform: rotate(360deg);
  }
}
@keyframes progress-bar-indeterminate {
  0% {
    stroke-dasharray: 1, 289.027;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 289.027, 289.027;
    stroke-dashoffset: -65px;
  }
  100% {
    stroke-dasharray: 289.027, 289.027;
    stroke-dashoffset: -289.027px;
  }
}
</style>
