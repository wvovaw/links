<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { type VariantProps, cva } from "cva";

const avatarIndicatorVariant = cva("absolute w-3 h-3 border border-2px border-surface rounded-none", {
  variants: {
    vertical: {
      top: "top-0",
      bottom: "bottom-0",
    },
    horizontal: {
      start: "start-0",
      end: "end-0",
    },
    color: {
      roshi: "bg-success",
      krillin: "bg-accent",
      chichi: "bg-danger",
    },
    ping: {
      true: "motion-safe:animate-ping",
      false: "",
    },
  },
  defaultVariants: {
    vertical: "bottom",
    horizontal: "end",
    color: "roshi",
  },
});
type AvatarVariantProps = VariantProps<typeof avatarIndicatorVariant>;

const props = defineProps<{
  class?: HTMLAttributes["class"];
  vertical?: AvatarVariantProps["vertical"];
  horizontal?: AvatarVariantProps["horizontal"];
  color?: AvatarVariantProps["color"];
  ping?: AvatarVariantProps["ping"];
}>();
</script>

<template>
  <span :class="[avatarIndicatorVariant({ vertical, horizontal, color }), props.class]" aria-hidden="true" />
  <span
    v-if="ping"
    :class="[avatarIndicatorVariant({ vertical, horizontal, color, ping }), props.class]"
    aria-hidden="true"
  />
</template>
