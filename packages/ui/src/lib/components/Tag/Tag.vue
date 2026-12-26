<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { type HTMLAttributes, computed, getCurrentInstance } from "vue";

const badgeVariants = cva(
  "flex items-center rounded-none gap-1 select-none font-mono font-medium data-[disabled]:opacity-60",
  {
    variants: {
      variant: {
        fill: "",
        outline: "",
      },
      size: {
        xs: "py-0 px-1.5 h-4 text-moon-10 font-semibold",
        sm: "py-0.5 px-2 h-6 text-moon-12 font-semibold",
      },
      color: { default: "", piccolo: "", hit: "", roshi: "", chichi: "", krillin: "" },
    },
    compoundVariants: [
      { color: "default", variant: "fill", class: "text-canvas bg-ink" },
      { color: "default", variant: "outline", class: "border-(1 line-strong) bg-field text-ink" },
      { color: ["piccolo", "hit", "krillin"], variant: "fill", class: "text-on-accent bg-accent" },
      { color: ["piccolo", "hit", "krillin"], variant: "outline", class: "text-accent border-(1 accent) bg-field" },
      { color: "chichi", variant: "fill", class: "text-on-accent bg-danger" },
      { color: "chichi", variant: "outline", class: "text-danger border-(1 danger) bg-field" },
      { color: "roshi", variant: "fill", class: "text-on-accent bg-success" },
      { color: "roshi", variant: "outline", class: "text-success border-(1 success) bg-field" },
    ],
    defaultVariants: {
      variant: "fill",
      color: "default",
      size: "sm",
    },
  },
);
const iconVariants = cva("", {
  variants: {
    size: { xs: "text-moon-12", sm: "text-moon-14" },
  },
  defaultVariants: {
    size: "sm",
  },
});
type BadgeVariants = VariantProps<typeof badgeVariants>;

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"];
    variant?: BadgeVariants["variant"];
    size?: BadgeVariants["size"];
    color?: BadgeVariants["color"];
    iconLeft?: string;
    iconRight?: string;
  }>(),
  {
    size: "sm",
    variant: "fill",
    color: "default",
  },
);

const emit = defineEmits<{
  iconLeftClick: [];
  iconRightClick: [];
}>();

const hasLeftIconClickEventListener = computed(() => !!getCurrentInstance()?.vnode.props?.onIconLeftClick);
const hasRightIconClickEventListener = computed(() => !!getCurrentInstance()?.vnode.props?.onIconRightClick);
</script>

<template>
  <div :class="[badgeVariants({ variant, size, color }), props.class ?? '']" v-bind="$attrs">
    <component
      :is="hasLeftIconClickEventListener ? 'button' : 'span'"
      v-if="iconLeft !== undefined"
      :class="[iconVariants({ size }), iconLeft]"
      aria-hidden="true"
      @click="emit('iconLeftClick')"
    />
    <slot />
    <component
      :is="hasRightIconClickEventListener ? 'button' : 'span'"
      v-if="iconRight !== undefined"
      :class="[iconVariants({ size }), iconRight]"
      aria-hidden="true"
      @click="emit('iconRightClick')"
    />
  </div>
</template>
