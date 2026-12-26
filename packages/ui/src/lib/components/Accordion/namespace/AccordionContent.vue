<script setup lang="ts">
import { AccordionContent, type AccordionContentProps } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const props = defineProps<AccordionContentProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
</script>

<template>
  <AccordionContent
    v-bind="delegatedProps"
    class="overflow-hidden border-t border-line bg-surface font-mono text-moon-14 text-ink motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down"
  >
    <div class="p-3" :class="props.class">
      <slot />
    </div>
  </AccordionContent>
</template>
