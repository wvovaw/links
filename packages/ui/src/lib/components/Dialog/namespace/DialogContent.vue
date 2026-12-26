<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui";

import { DialogClose, DialogContent, DialogOverlay, DialogPortal, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

import { UIButton } from "../../Button";

const props = defineProps<DialogContentProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<DialogContentEmits>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;

  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <DialogPortal>
    <DialogContent
      v-bind="forwarded"
      class="fixed left-1/2 top-1/2 z-60 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-none border border-line-strong bg-surface p-6 font-mono text-ink motion-safe:data-[state=open]:(animate-in fade-in-0 zoom-in-95 slide-in-left-1/2 slide-in-top-1/2) motion-safe:data-[state=closed]:(animate-out fade-out-0 zoom-out-95 slide-out-left-1/2 slide-out-top-1/2)"
      style="pointer-events: auto"
      :class="props.class"
    >
      <slot />

      <div class="absolute right-4 top-4">
        <DialogClose as-child>
          <UIButton icon="i-lucide:x" size="xs" variant="ghost" />
        </DialogClose>
      </div>
    </DialogContent>
    <DialogOverlay
      class="fixed inset-0 z-50 bg-overlay motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:fade-in-0"
    />
  </DialogPortal>
</template>
