<script setup lang="ts">
import { PaginationEllipsis, type PaginationEllipsisProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const props = defineProps<
  PaginationEllipsisProps & {
    class?: HTMLAttributes["class"];
  }
>();
const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <PaginationEllipsis
    v-bind="delegatedProps"
    class="flex h-8 w-8 items-center justify-center font-mono text-moon-14 text-muted"
    :class="[props.class]"
  >
    <slot>
      <span class="i-lucide:more-horizontal" />
    </slot>
  </PaginationEllipsis>
</template>
