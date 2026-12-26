<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { Label, type LabelProps } from "reka-ui";
import { type HTMLAttributes, type LabelHTMLAttributes, computed } from "vue";

const labelVariants = cva("w-full block font-mono font-medium text-muted pb-2", {
  variants: {
    size: {
      sm: "text-moon-12",
      md: "text-moon-14",
      lg: "text-moon-16",
    },
    disabled: { true: "opacity-60 cursor-not-allowed", false: "" },
  },
  defaultVariants: {
    disabled: false,
    size: "md",
  },
});
type LabelVariants = VariantProps<typeof labelVariants>;

const props = defineProps<
  LabelProps & {
    class?: HTMLAttributes["class"];
    for?: LabelHTMLAttributes["for"];
    size?: LabelVariants["size"];
    disabled?: boolean;
  }
>();

const delegatedProps = computed(() => {
  const { class: _, disabled: _d, size: _s, ...delegated } = props;

  return delegated;
});
</script>

<template>
  <Label v-bind="delegatedProps" :class="[labelVariants({ size, disabled }), props.class]">
    <slot />
  </Label>
</template>
