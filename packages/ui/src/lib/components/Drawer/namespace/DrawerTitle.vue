<script lang="ts" setup>
import type { DrawerTitleProps } from "vaul-vue";

import { DrawerTitle } from "vaul-vue";
import { type HtmlHTMLAttributes, computed } from "vue";

const props = defineProps<DrawerTitleProps & { class?: HtmlHTMLAttributes["class"] }>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <DrawerTitle
    v-bind="delegatedProps"
    class="font-mono text-moon-18 font-semibold leading-tight tracking-tight text-ink"
    :class="props.class"
  >
    <slot />
  </DrawerTitle>
</template>
