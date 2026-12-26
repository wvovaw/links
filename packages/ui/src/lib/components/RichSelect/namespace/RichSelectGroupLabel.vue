<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { SelectLabel, type SelectLabelProps } from "reka-ui";

const props = defineProps<SelectLabelProps & { class?: HTMLAttributes["class"] }>();
</script>

<template>
  <SelectLabel class="py-1.5 pl-8 pr-2 font-mono text-moon-12 font-semibold text-muted" :class="[props.class]">
    <slot />
  </SelectLabel>
</template>
