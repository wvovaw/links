<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { Primitive, type PrimitiveProps } from "reka-ui";

const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      class?: HTMLAttributes["class"];
      isActive?: boolean;
    }
  >(),
  {
    as: "div",
  },
);
</script>

<template>
  <Primitive
    class="flex gap-2 justify-between items-center p-2 bg-transparent rounded-none font-mono text-moon-14 text-ink select-none cursor-pointer w-full transition-colors duration-150 motion-reduce:transition-none hover:bg-accent-soft focus:bg-accent-soft focus-visible:(outline-solid outline-2 outline-offset--2 outline-accent) group-focus:bg-accent-soft data-[menuitem-active=true]:bg-accent-soft data-[disabled]:(text-muted cursor-not-allowed hover:bg-transparent focus:bg-transparent)"
    :class="props.class"
    :data-menuitem-active="isActive"
    v-bind="props"
  >
    <slot />
  </Primitive>
</template>
