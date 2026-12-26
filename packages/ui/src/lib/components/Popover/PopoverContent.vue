<script setup lang="ts">
import type { PopoverContentEmits, PopoverContentProps } from "reka-ui";

import { PopoverContent, PopoverPortal, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<
    PopoverContentProps & {
      class?: HTMLAttributes["class"];
    }
  >(),
  {
    align: "center",
    sideOffset: 6,
  },
);
const emits = defineEmits<PopoverContentEmits>();

const delegatedProps = computed(() => {
  const { class: _cl, ...delegated } = props;
  return delegated;
});
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <PopoverPortal>
    <PopoverContent
      v-bind="forwarded"
      class="w-72 z-[999999] overflow-hidden rounded-none border border-line-strong bg-surface p-4 box-border flex flex-col gap-1 font-mono text-moon-14 text-ink focus:outline-none motion-safe:data-[state=open]:(animate-in fade-in-0 zoom-in-95) motion-safe:data-[state=closed]:(animate-out fade-out-0 zoom-out-95) data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
      :class="props.class"
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
