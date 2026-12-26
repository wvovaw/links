<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { SwitchRoot, type SwitchRootEmits, type SwitchRootProps, SwitchThumb, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, computed } from "vue";

const switchRootVariants = cva(
  "block cursor-pointer rounded-none bg-field ring-1 ring-inset ring-line-strong transition-colors duration-150 focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent) motion-reduce:transition-none disabled:(opacity-60 cursor-not-allowed)",
  {
    variants: {
      color: {
        piccolo: "data-[state=checked]:bg-accent data-[state=checked]:ring-accent",
        hit: "data-[state=checked]:bg-accent data-[state=checked]:ring-accent",
        chichi: "data-[state=checked]:bg-danger data-[state=checked]:ring-danger",
        krillin: "data-[state=checked]:bg-accent data-[state=checked]:ring-accent",
        roshi: "data-[state=checked]:bg-success data-[state=checked]:ring-success",
      },
      size: { xs: "w-7 h-4 p-0.5", sm: "w-11 h-6 p-1", md: "w-[3.75rem] h-8 p-1" },
    },
    defaultVariants: {
      color: "piccolo",
      size: "md",
    },
  },
);
type SwitchRootVariants = VariantProps<typeof switchRootVariants>;
const switchThumbVariants = cva(
  "absolute top-1/2 -translate-y-1/2 pointer-events-none rounded-none bg-ink data-[state=checked]:bg-on-accent transition-all motion-reduce:transition-none start-0",
  {
    variants: {
      size: { xs: "w-3 h-3", sm: "w-4 h-4", md: "w-6 h-6" },
    },
    compoundVariants: [
      { size: "xs", class: "data-[state=checked]:(ltr:left-[calc(100%-12px)] rtl:right-[calc(100%-12px)])" },
      { size: "sm", class: "data-[state=checked]:(ltr:left-[calc(100%-16px)] rtl:right-[calc(100%-16px)])" },
      { size: "md", class: "data-[state=checked]:(ltr:left-[calc(100%-24px)] rtl:right-[calc(100%-24px)])" },
    ],
    defaultVariants: {
      size: "md",
    },
  },
);

const props = withDefaults(
  defineProps<
    SwitchRootProps & {
      color?: SwitchRootVariants["color"];
      size?: SwitchRootVariants["size"];
      class?: HTMLAttributes["class"];
    }
  >(),
  {
    color: "piccolo",
    size: "md",
  },
);
const emits = defineEmits<SwitchRootEmits>();

const delegatedProps = computed(() => {
  const { class: _c, color: _co, size: _s, ...delegated } = props;
  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <SwitchRoot v-bind="forwarded" :class="switchRootVariants({ color, size })">
    <span class="block relative h-full w-full">
      <SwitchThumb :class="switchThumbVariants({ size })" />
    </span>
  </SwitchRoot>
</template>
