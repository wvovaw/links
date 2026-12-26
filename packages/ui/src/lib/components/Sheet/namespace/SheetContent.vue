<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import {
  DialogClose,
  DialogContent,
  type DialogContentEmits,
  type DialogContentProps,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

import { UIButton } from "../../Button";

defineOptions({
  inheritAttrs: false,
});

const sheetVariants = cva(
  "fixed z-50 gap-4 rounded-none border-line-strong bg-surface p-6 font-mono text-ink transition ease-in-out motion-reduce:transition-none motion-safe:data-[state=open]:(animate-in animate-ease-out animate-duration-150) motion-safe:data-[state=closed]:(animate-out animate-duration-100)",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);
type SheetVariants = VariantProps<typeof sheetVariants>;

const props = defineProps<
  DialogContentProps & {
    class?: HTMLAttributes["class"];
    side?: SheetVariants["side"];
  }
>();
const emits = defineEmits<DialogContentEmits>();

const delegatedProps = computed(() => {
  const { class: _, side: _s, ...delegated } = props;
  return delegated;
});
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      class="fixed inset-0 z-50 bg-overlay motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:fade-in-0"
    />
    <DialogContent :class="[sheetVariants({ side }), props.class]" v-bind="{ ...forwarded, ...$attrs }">
      <slot />
      <div class="absolute right-4 top-4">
        <DialogClose as-child>
          <UIButton icon="i-lucide:x" size="xs" variant="ghost" />
        </DialogClose>
      </div>
    </DialogContent>
  </DialogPortal>
</template>
