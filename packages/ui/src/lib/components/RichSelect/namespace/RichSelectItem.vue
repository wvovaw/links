<script setup lang="ts">
import { SelectItem, SelectItemIndicator, type SelectItemProps, SelectItemText, useForwardProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

import { UIMenu } from "../../Menu";

const props = defineProps<SelectItemProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
  <SelectItem v-bind="forwardedProps" :class="[props.class]" class="p-1 outline-none group">
    <UIMenu.Item
      class="rounded-none font-mono text-moon-14 text-ink hover:bg-accent-soft! focus:bg-accent-soft! group-focus:bg-accent-soft! data-[menuitem-active=true]:bg-accent-soft!"
    >
      <UIMenu.Title>
        <SelectItemText><slot /></SelectItemText>
      </UIMenu.Title>
      <SelectItemIndicator>
        <span class="block i-lucide:check h-4 w-4 text-accent" />
      </SelectItemIndicator>
    </UIMenu.Item>
  </SelectItem>
</template>
