<script setup lang="ts">
import type { IBlockPropertyColor } from "@links/blocks";

import { UIInput, UIInputHint, UIInputLabel } from "@links/ui";

interface IColorFieldProps {
  field: IBlockPropertyColor;
  id: string;
}
defineProps<IColorFieldProps>();
const model = defineModel<IBlockPropertyColor["value"]>();
const debounce = useDebounceFn((f: () => void) => f(), 200);
</script>

<template>
  <UIInputLabel :for="id" class="lowercase">
    {{ field.label }}
  </UIInputLabel>
  <div class="flex flex-row gap-2">
    <input
      :model-value="model"
      :value="model"
      type="color"
      @input="(e) => debounce(() => (model = (e.target as HTMLInputElement).value))"
    />
    <UIInput :id="id" v-model="model" type="text" full-width />
  </div>
  <UIInputHint v-if="field.hint">
    {{ field.hint }}
  </UIInputHint>
</template>

<style>
input[type="color"] {
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
  background: none;
  border: 0;
  cursor: pointer;
  box-sizing: border-box;
  height: 100%;
  aspect-ratio: 1/1;
  border: 1px solid var(--line-strong);
  border-radius: 0;
  overflow: hidden;
}
input[type="color"]:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
::-webkit-color-swatch-wrapper {
  padding: 0;
}
::-webkit-color-swatch {
  border: 0;
  border-radius: 0;
}
::-moz-color-swatch,
::-moz-focus-inner {
  border: 0;
}
::-moz-focus-inner {
  padding: 0;
}
</style>
