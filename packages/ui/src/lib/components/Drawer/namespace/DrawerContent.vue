<script lang="ts" setup>
import type { DialogContentEmits, DialogContentProps } from "reka-ui";
import type { HtmlHTMLAttributes } from "vue";

import { usePreferredReducedMotion } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { DrawerContent, DrawerOverlay, DrawerPortal } from "vaul-vue";
import { computed } from "vue";

const props = defineProps<DialogContentProps & { class?: HtmlHTMLAttributes["class"] }>();
const emits = defineEmits<DialogContentEmits>();

const forwarded = useForwardPropsEmits(props, emits);
const reducedMotion = usePreferredReducedMotion();
const vaulAnimate = computed(() => (reducedMotion.value === "reduce" ? "false" : undefined));
</script>

<template>
  <DrawerPortal>
    <DrawerOverlay
      class="fixed inset-0 z-50 bg-overlay motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:fade-in-0"
      :data-vaul-animate="vaulAnimate"
    />
    <DrawerContent
      v-bind="forwarded"
      class="fixed inset-x-0 bottom-0 z-50 p-4 mt-24 flex h-auto flex-col rounded-none border-t border-line-strong bg-surface font-mono text-ink motion-reduce:transition-none!"
      :data-vaul-animate="vaulAnimate"
      :class="props.class"
    >
      <div class="mx-auto mb-4 h-1 w-[100px] rounded-none bg-line-strong" />
      <slot />
    </DrawerContent>
  </DrawerPortal>
</template>
