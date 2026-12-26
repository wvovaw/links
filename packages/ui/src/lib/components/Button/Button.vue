<script setup lang="ts">
import { type VariantProps, cva } from "cva";
import { Primitive, type PrimitiveProps } from "reka-ui";
import { type ButtonHTMLAttributes, type HTMLAttributes, useSlots } from "vue";

const sl = useSlots();
const noChildren = !sl?.default; // checking if default slot is empty

const buttonVariants = cva(
  "relative inline-flex shrink-0 justify-center items-center gap-2 rounded-none border font-mono font-semibold no-underline whitespace-nowrap select-none transition-(colors shadow transform) duration-150 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none disabled:(opacity-50 cursor-not-allowed)",
  {
    variants: {
      variant: {
        fill: "",
        outline: "bg-transparent",
        ghost: "bg-transparent border-transparent",
        link: "bg-transparent border-transparent underline-offset-4",
      },
      size: {
        xs: "h-6 text-moon-12",
        sm: "h-8 text-moon-14",
        md: "h-10 text-moon-14",
        lg: "h-12 text-moon-16",
        xl: "h-14 text-moon-16",
      },
      color: { piccolo: "", hit: "", roshi: "", chichi: "", krillin: "" },
      fullWidth: { true: "w-full", false: "" },
      hasIconOrLoading: { true: "", false: "" },
      iconOnly: { true: "", false: "" },
      iconPos: { left: "", right: "" },
      disabled: { true: "opacity-50 cursor-not-allowed", false: "" },
      animation: {
        error: "animate-error bg-danger! text-on-accent! border-danger! ring-danger!",
        pulse: "animate-pulse2",
      },
    },
    compoundVariants: [
      /* Sizing and paddings for icon-only buttons */
      { iconOnly: true, size: ["xs"], class: "h-6! w-6!" },
      { iconOnly: true, size: ["sm"], class: "h-8! w-8!" },
      { iconOnly: true, size: ["md"], class: "h-10! w-10!" },
      { iconOnly: true, size: ["lg"], class: "h-12! w-12!" },
      { iconOnly: true, size: ["xl"], class: "h-14! w-14!" },

      /* Sizing and paddings without icons */
      { hasIconOrLoading: false, size: ["xs"], class: "px-2 py-1" },
      { hasIconOrLoading: false, size: ["sm"], class: "px-3 py-1" },
      { hasIconOrLoading: false, size: ["md"], class: "px-4 py-2" },
      { hasIconOrLoading: false, size: ["lg"], class: "px-4 py-3" },
      { hasIconOrLoading: false, size: ["xl"], class: "px-6 py-4" },

      /* Sizing and paddings depending on icon pos */
      { iconOnly: false, hasIconOrLoading: true, iconPos: "left", size: ["xs"], class: "ps-2 pe-2 py-1 gap-1" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "right", size: ["xs"], class: "ps-2 pe-2 py-1 gap-1" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "left", size: ["sm"], class: "ps-2 pe-2 py-1 gap-1" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "right", size: ["sm"], class: "ps-2 pe-2 py-1 gap-1" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "left", size: ["md"], class: "ps-3 pe-3 py-2 gap-2" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "right", size: ["md"], class: "ps-3 pe-3 py-2 gap-2" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "left", size: ["lg"], class: "ps-3 pe-4 py-3 gap-2" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "right", size: ["lg"], class: "ps-4 pe-3 py-3 gap-2" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "left", size: ["xl"], class: "ps-4 pe-5 py-4 gap-2" },
      { iconOnly: false, hasIconOrLoading: true, iconPos: "right", size: ["xl"], class: "ps-5 pe-4 py-4 gap-2" },

      /* Fill buttons: primary CTA on the accent surface */
      {
        variant: "fill",
        color: ["piccolo", "hit", "krillin"],
        class: "border-accent bg-accent text-on-accent shadow-hard",
      },
      { variant: "fill", color: "chichi", class: "border-danger bg-danger text-on-accent shadow-hard" },
      { variant: "fill", color: "roshi", class: "border-success bg-success text-on-accent shadow-hard" },
      /* Enabled fill buttons press into their hard offset shadow */
      {
        variant: "fill",
        disabled: false,
        class:
          "hover:brightness-95 motion-safe:hover:translate-x-[-1px] motion-safe:hover:translate-y-[-1px] motion-safe:hover:shadow-[3px_3px_0_var(--hard)] motion-safe:active:translate-x-[2px] motion-safe:active:translate-y-[2px] motion-safe:active:shadow-none",
      },
      /* Outline buttons: quiet secondary, colored only by its semantic role */
      { variant: "outline", color: "piccolo", class: "border-line-strong text-ink" },
      { variant: "outline", color: ["hit", "krillin"], class: "border-accent text-accent" },
      { variant: "outline", color: "chichi", class: "border-danger text-danger" },
      { variant: "outline", color: "roshi", class: "border-success text-success" },
      { variant: "outline", disabled: false, color: "piccolo", class: "hover:bg-field" },
      { variant: "outline", disabled: false, color: ["hit", "krillin"], class: "hover:bg-accent-soft" },
      { variant: "outline", disabled: false, color: "chichi", class: "hover:bg-accent-soft" },
      { variant: "outline", disabled: false, color: "roshi", class: "hover:bg-field" },
      /* Ghost buttons */
      { variant: "ghost", color: ["piccolo", "hit", "krillin"], class: "text-muted" },
      { variant: "ghost", color: "chichi", class: "text-danger" },
      { variant: "ghost", color: "roshi", class: "text-success" },
      { variant: "ghost", disabled: false, color: ["piccolo", "hit", "krillin"], class: "hover:(bg-field text-ink)" },
      { variant: "ghost", disabled: false, color: "chichi", class: "hover:(bg-accent-soft text-danger)" },
      { variant: "ghost", disabled: false, color: "roshi", class: "hover:(bg-field text-success)" },
      /* Link buttons */
      { variant: "link", color: ["piccolo", "hit", "krillin"], class: "text-accent" },
      { variant: "link", color: "chichi", class: "text-danger" },
      { variant: "link", color: "roshi", class: "text-success" },
      { variant: "link", disabled: false, class: "hover:underline" },
    ],
    defaultVariants: {
      variant: "fill",
      color: "piccolo",
      size: "md",
      fullWidth: false,
      disabled: false,
    },
  },
);

const buttonIconVariants = cva("", {
  variants: {
    fullWidth: { true: "", false: "" },
    iconPos: { left: "", right: "" },
    loading: { true: "i-lucide:loader! animate-spin", false: "" },
  },
  compoundVariants: [
    { iconPos: "left", fullWidth: true, class: "absolute block start-3" },
    { iconPos: "right", fullWidth: true, class: "absolute block end-3" },
  ],
  defaultVariants: {
    iconPos: "left",
  },
});

type ButtonVariants = VariantProps<typeof buttonVariants>;
type ButtonIconVariants = VariantProps<typeof buttonIconVariants>;

const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      class?: HTMLAttributes["class"];
      type?: ButtonHTMLAttributes["type"];
      variant?: ButtonVariants["variant"];
      size?: ButtonVariants["size"];
      color?: ButtonVariants["color"];
      icon?: string;
      iconPos?: ButtonIconVariants["iconPos"];
      animation?: ButtonVariants["animation"];
      loading?: boolean;
      fullWidth?: boolean;
      disabled?: boolean;
    }
  >(),
  {
    as: "button",
    variant: "fill",
    size: "md",
    color: "piccolo",
    iconPos: "left",
  },
);
</script>

<template>
  <Primitive
    :class="[
      buttonVariants({
        variant,
        size,
        color,
        fullWidth,
        hasIconOrLoading: !!icon || loading,
        iconPos,
        iconOnly: noChildren,
        animation,
        disabled: !!disabled,
      }),
      props.class,
    ]"
    :disabled="disabled"
    :type="type"
    :as="as"
    :as-child="asChild"
    v-bind="$attrs"
  >
    <span
      v-if="iconPos === 'left' && (icon || loading)"
      aria-hidden="true"
      :class="[icon, buttonIconVariants({ iconPos, fullWidth, loading })]"
    />
    <slot />
    <span
      v-if="iconPos === 'right' && (icon || loading)"
      aria-hidden="true"
      :class="[icon, buttonIconVariants({ iconPos, fullWidth, loading })]"
    />
  </Primitive>
</template>
