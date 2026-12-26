<script setup lang="ts">
import type { SliderRootEmits, SliderRootProps } from "reka-ui";

import { type VariantProps, cva } from "cva";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, computed, ref } from "vue";

const variants = {
  color: { piccolo: "", hit: "", chichi: "", krillin: "", roshi: "" },
  size: { sm: "", md: "", lg: "" },
};

const rootVariants = cva("relative h-fit flex w-full touch-none select-none items-center", { variants });
const trackVariants = cva("relative w-full grow overflow-hidden rounded-none bg-line", {
  variants,
  compoundVariants: [
    { size: "sm", class: "h-1.5" },
    { size: "md", class: "h-2" },
    { size: "lg", class: "h-3" },
  ],
});
const rangeVariants = cva("absolute h-full bg-accent", {
  variants,
  compoundVariants: [
    { color: "chichi", class: "bg-danger" },
    { color: "roshi", class: "bg-success" },
  ],
});
const thumbVariants = cva(
  "absolute border-box cursor-grab block rounded-none border-2 bg-surface focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent) motion-reduce:transition-none",
  {
    variants,
    compoundVariants: [
      { color: "piccolo", class: "border-accent" },
      { color: "hit", class: "border-accent" },
      { color: "chichi", class: "border-danger" },
      { color: "krillin", class: "border-accent" },
      { color: "roshi", class: "border-success" },
      { size: "sm", class: "h-3 w-3" },
      { size: "md", class: "h-4 w-4" },
      { size: "lg", class: "h-5 w-5" },
    ],
  },
);
type SliderVariants = VariantProps<typeof rootVariants>;

const props = withDefaults(
  defineProps<
    SliderRootProps & {
      class?: HTMLAttributes["class"];
      color?: SliderVariants["color"];
      size?: SliderVariants["size"];
      nOfThumbs?: number;
    }
  >(),
  {
    nOfThumbs: 1,
    color: "piccolo",
    size: "md",
  },
);
const emits = defineEmits<SliderRootEmits>();

const delegatedProps = computed(() => {
  const { class: _, nOfThumbs: _n, color: _co, size: _s, ...delegated } = props;
  return delegated;
});
const forwarded = useForwardPropsEmits(delegatedProps, emits);

// Active means in current interaction.
// If user clicks somewhere on the track there's no transition on it
const active = ref(false);
const transitionClass = computed(() => {
  if (active.value) return "";
  else return "transition-all duration-400 ease-out motion-reduce:transition-none";
});
</script>

<template>
  <SliderRoot
    :class="[rootVariants({ color, size }), props.class]"
    v-bind="forwarded"
    @pointerdown="active = true"
    @pointerup="active = false"
    @keydown="active = true"
    @keyup="active = false"
  >
    <template #default="{ modelValue }">
      <SliderTrack :class="trackVariants({ color, size })">
        <SliderRange :class="[rangeVariants({ color, size }), transitionClass]" />
      </SliderTrack>

      <SliderThumb v-for="thumb of nOfThumbs" :key="thumb" :class="[thumbVariants({ color, size }), transitionClass]">
        <slot :name="`thumb-${thumb}`" :value="modelValue?.[thumb - 1]" />
      </SliderThumb>
    </template>
  </SliderRoot>
</template>
