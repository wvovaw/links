<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { AccordionHeader, AccordionTrigger, type AccordionTriggerProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const accordionTriggerVariants = cva(
  "group relative flex w-full flex-1 cursor-pointer items-center justify-between gap-2 rounded-none bg-transparent text-start font-mono font-medium text-ink transition-colors duration-150 hover:bg-field focus-visible:(outline-solid outline-2 outline-offset--2 outline-accent) motion-reduce:transition-none data-[state=open]:bg-field data-[disabled]:(cursor-not-allowed opacity-60)",
  {
    variants: {
      size: {
        sm: "p-2 text-moon-12",
        md: "px-3 py-2.5 text-moon-14",
        lg: "p-3 text-moon-14",
        xl: "p-4 text-moon-16",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
type AccordionTriggerVariants = VariantProps<typeof accordionTriggerVariants>;

const props = defineProps<
  AccordionTriggerProps & {
    class?: HTMLAttributes["class"];
    size?: AccordionTriggerVariants["size"];
  }
>();

const delegatedProps = computed(() => {
  const { class: _, size: _si, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger v-bind="delegatedProps" :class="[accordionTriggerVariants({ size }), props.class]">
      <slot />
      <slot name="icon">
        <span
          class="i-lucide:chevron-down h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </slot>
    </AccordionTrigger>
  </AccordionHeader>
</template>
