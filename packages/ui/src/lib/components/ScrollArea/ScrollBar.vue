<script setup lang="ts">
import { ScrollAreaScrollbar, type ScrollAreaScrollbarProps, ScrollAreaThumb } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const props = withDefaults(
  defineProps<
    ScrollAreaScrollbarProps & {
      barClass?: HTMLAttributes["class"];
      thumbClass?: HTMLAttributes["class"];
    }
  >(),
  {
    orientation: "vertical",
  },
);

const delegatedProps = computed(() => {
  const { barClass: _bc, thumbClass: _thc, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <ScrollAreaScrollbar
    v-bind="delegatedProps"
    class="flex touch-none select-none transition-colors duration-150 motion-reduce:transition-none rounded-none py-1"
    :class="[
      {
        'h-full w-3 bg-line px-3px': orientation === 'vertical',
        'h-3 flex-col bg-line py-3px': orientation === 'horizontal',
      },
      props.barClass,
    ]"
  >
    <ScrollAreaThumb class="relative flex-1 rounded-none bg-line-strong" :class="props.thumbClass" />
  </ScrollAreaScrollbar>
</template>
