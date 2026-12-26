<script setup lang="ts">
import type { HTMLAttributes, Ref } from "vue";

import { type VariantProps, cva } from "cva";
import { TabsTrigger, type TabsTriggerProps, useForwardProps } from "reka-ui";
import { computed, inject } from "vue";

const tabsTriggerVariants = cva(
  "flex w-full cursor-pointer items-center justify-center overflow-clip whitespace-nowrap rounded-none font-mono font-medium transition-colors duration-150 focus-visible:(outline-solid outline-2 outline-offset--2 outline-accent) motion-reduce:transition-none data-[disabled]:(cursor-not-allowed opacity-60)",
  {
    variants: {
      variant: {
        pill: "rounded-none data-[state=inactive]:(text-muted hover:(bg-surface text-ink)) data-[state=active]:(bg-accent text-on-accent)",
        tab: "relative -mb-px border-b-2 border-transparent data-[state=inactive]:(text-muted hover:(border-line-strong text-ink)) data-[state=active]:(border-accent text-ink)",
      },
      size: {
        sm: "gap-1 text-moon-12",
        md: "gap-1 text-moon-14",
        lg: "gap-2 text-moon-14",
      },
      disabled: {
        true: "cursor-not-allowed opacity-60",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "pill", size: "sm", class: "h-8 px-2.5" },
      { variant: "pill", size: "md", class: "h-9 px-3" },
      { variant: "pill", size: "lg", class: "h-10 px-4" },
      { variant: "tab", size: "sm", class: "px-2 py-2" },
      { variant: "tab", size: "md", class: "px-3 py-2" },
      { variant: "tab", size: "lg", class: "px-4 py-2.5" },
      { variant: "pill", disabled: true, class: "data-[state=inactive]:hover:(bg-transparent! text-muted!)" },
      { variant: "tab", disabled: true, class: "hover:border-transparent!" },
    ],
  },
);
type TabsTriggerVariants = VariantProps<typeof tabsTriggerVariants>;

const props = defineProps<
  TabsTriggerProps & {
    class?: HTMLAttributes["class"];
    disabled?: boolean;
  }
>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;
  return delegated;
});
const forwardedProps = useForwardProps(delegatedProps);

// Provided by TabsList.vue
const listParams = inject<{ size: Ref<TabsTriggerVariants["size"]>; variant: Ref<TabsTriggerVariants["variant"]> }>(
  "tabsList",
);
</script>

<template>
  <TabsTrigger
    :class="[
      tabsTriggerVariants({ size: listParams?.size.value, variant: listParams?.variant.value, disabled }),
      props.class,
    ]"
    v-bind="forwardedProps"
  >
    <slot />
  </TabsTrigger>
</template>
