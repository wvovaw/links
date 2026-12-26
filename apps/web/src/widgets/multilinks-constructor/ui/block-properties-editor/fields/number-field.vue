<script setup lang="ts">
import type { IBlockPropertyNumber } from "@links/blocks";

import { UIButton, UIInput, UIInputHint, UIInputLabel } from "@links/ui";

interface ITextFieldProps {
  field: IBlockPropertyNumber;
  id: string;
}
const props = defineProps<ITextFieldProps>();
const model = defineModel<IBlockPropertyNumber["value"]>();

/**
 Increment or decrement field value depending on what 1 or -1 provided.

 A cleared `type="number"` input hands the model an empty string, and `"" + 1` is the text `"1"`,
 which passes the range check and is stored as text: the value is read as a number before the
 arithmetic so the field always writes back a number.
 */
function stepValue(modifier: 1 | -1) {
  const newVal = Number(model.value ?? 0) + props.field.step * modifier;
  if (newVal <= props.field.max && newVal >= props.field.min) model.value = newVal;
}
</script>

<template>
  <UIInputLabel :for="id" class="lowercase">
    {{ field.label }}
  </UIInputLabel>
  <div class="flex gap-2">
    <UIButton variant="ghost" icon="i-lucide:minus" icon-pos="right" class="shrink-0" @click="stepValue(-1)" />
    <UIInput :id="id" v-model="model" full-width type="number" :min="field.min" :max="field.max" :step="field.step" />
    <UIButton variant="ghost" icon="i-lucide:plus" icon-pos="right" class="shrink-0" @click="stepValue(1)" />
  </div>
  <UIInputHint v-if="field.hint">
    {{ field.hint }}
  </UIInputHint>
</template>
