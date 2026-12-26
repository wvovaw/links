<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { TabsList, type TabsListProps } from "reka-ui";
import { type HTMLAttributes, computed, inject, provide, readonly, toRefs } from "vue";

const tabsListVariants = cva("flex w-fit items-center justify-start font-mono", {
  variants: {
    variant: {
      pill: "rounded-none border border-line-strong bg-field p-0",
      tab: "gap-4 border-b border-line",
    },
    size: { sm: "", md: "", lg: "" },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
});
type TabsSegmentVariants = VariantProps<typeof tabsListVariants>;

const props = withDefaults(
  defineProps<
    TabsListProps & {
      class?: HTMLAttributes["class"];
      size?: TabsSegmentVariants["size"];
      variant?: TabsSegmentVariants["variant"];
    }
  >(),
  {
    size: "md",
    variant: "pill",
  },
);

const delegatedProps = computed(() => {
  const { class: _, size: _s, ...delegated } = props;
  return delegated;
});

// Provided by Tabs.vue
const { orientation } = inject<{ orientation: "horizontal" | "vertical" }>("tabs", { orientation: "horizontal" });

const { size, variant } = toRefs(props);
provide("tabsList", {
  size: readonly(size),
  variant: readonly(variant),
});
</script>

<template>
  <TabsList v-bind="delegatedProps" :class="[tabsListVariants({ size, variant, orientation }), props.class]">
    <slot />
  </TabsList>
</template>
