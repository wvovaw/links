<script setup lang="ts">
import { ToastAction, type ToastActionProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const props = defineProps<ToastActionProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <ToastAction
    v-bind="delegatedProps"
    class="inline-flex h-8 shrink-0 items-center justify-center rounded-none border border-line-strong bg-transparent px-3 font-mono text-moon-14 font-medium outline-none transition-colors duration-150 motion-reduce:transition-none hover:bg-field focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent) disabled:(pointer-events-none opacity-50)"
    :class="props.class"
  >
    <slot />
  </ToastAction>
</template>
