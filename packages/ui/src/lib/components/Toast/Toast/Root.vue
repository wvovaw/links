<script setup lang="ts">
import type { ToastRootEmits, ToastRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { type VariantProps, cva } from "cva";
import { ToastRoot, useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-none border p-4 pr-10 font-mono text-moon-14 transition-transform duration-150 motion-reduce:transition-none data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[--reka-toast-swipe-end-x] data-[swipe=move]:translate-x-[--reka-toast-swipe-move-x] data-[swipe=move]:transition-none motion-safe:data-[state=open]:animate-toast-slide-in-up motion-safe:data-[state=closed]:animate-toast-hide motion-safe:data-[swipe=end]:animate-toast-swipe-out motion-safe:data-[state=open]:sm:animate-toast-slide-in-down",
  {
    variants: {
      variant: {
        default: "border-line-strong bg-surface text-ink",
        error: "border-danger bg-surface text-danger",
        warning: "border-accent bg-surface text-accent",
        success: "border-success bg-surface text-success",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
export type ToastVariants = VariantProps<typeof toastVariants>;

export interface ToastProps extends ToastRootProps {
  class?: HTMLAttributes["class"];
  variant?: ToastVariants["variant"];
  onOpenChange?: ((value: boolean) => void) | undefined;
}
const props = defineProps<ToastProps>();
const emits = defineEmits<ToastRootEmits>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <ToastRoot v-bind="forwarded" :class="[toastVariants({ variant }), props.class]" @update:open="onOpenChange">
    <slot />
  </ToastRoot>
</template>
