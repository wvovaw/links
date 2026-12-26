<script setup lang="ts">
import { UIButton } from "~ui/Button";
import { UITooltip } from "~ui/Tooltip";

import PreviewFrame from "../PreviewFrame.vue";
</script>

<template>
  <PreviewFrame>
    <UITooltip content-class="border border-accent bg-accent text-on-accent" arrow-class="fill-accent">
      <template #trigger>
        <UIButton>Hover me</UIButton>
      </template>
      <template #content> Customized tooltip content </template>
    </UITooltip>
  </PreviewFrame>
</template>
