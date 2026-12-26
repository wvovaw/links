<script setup lang="ts">
import { ToastClose, type ToastCloseProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

import { UIButton } from "../../Button";

const props = defineProps<
  ToastCloseProps & {
    class?: HTMLAttributes["class"];
  }
>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <ToastClose v-bind="delegatedProps" as-child>
    <UIButton
      class="absolute! right-3 top-3 rounded-none opacity-0 transition-opacity! duration-150 ease-in group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none!"
      :class="props.class"
      icon="i-lucide:x"
      variant="ghost"
      size="xs"
    />
  </ToastClose>
</template>
