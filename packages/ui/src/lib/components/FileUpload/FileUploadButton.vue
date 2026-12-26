<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import Clear from "./namespace/Clear.vue";
import FileList from "./namespace/FileList.vue";
import Root from "./namespace/Root.vue";
import Trigger from "./namespace/Trigger.vue";

const props = defineProps<{
  modelValue?: File | File[] | null;
  multiple?: boolean;
  accept?: string;
  label?: string;
  resetLabel?: string;
  class?: HTMLAttributes["class"];
}>();

const emits = defineEmits<{
  "update:modelValue": [payload: File | File[] | null];
  "change": [payload: File | File[] | null];
}>();
</script>

<template>
  <Root
    :model-value="props.modelValue"
    :multiple="multiple"
    :accept="accept"
    :class="props.class"
    @update:model-value="(e) => emits('update:modelValue', e)"
    @change="(e) => emits('change', e)"
  >
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <Trigger
          class="inline-flex cursor-pointer items-center gap-2 rounded-none border border-accent bg-accent px-3 py-1.5 font-mono text-moon-14 font-semibold text-on-accent shadow-hard transition-(colors shadow transform) duration-150 hover:brightness-95 focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent) motion-reduce:transition-none motion-safe:hover:translate-x-[-1px] motion-safe:hover:translate-y-[-1px] motion-safe:hover:shadow-[3px_3px_0_var(--hard)] motion-safe:active:translate-x-[2px] motion-safe:active:translate-y-[2px] motion-safe:active:shadow-none"
        >
          <span class="i-lucide:upload h-4 w-4" />
          <span>{{ label ?? "Upload File" }}{{ multiple ? "s" : "" }}</span>
        </Trigger>
        <Clear
          class="inline-flex cursor-pointer items-center gap-1 rounded-none border border-line-strong bg-transparent px-3 py-1.5 font-mono text-moon-14 font-medium text-ink transition-colors duration-150 hover:bg-field focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent) motion-reduce:transition-none"
        >
          <span class="i-lucide:refresh-ccw h-3.5 w-3.5" />
          <span>{{ resetLabel ?? "Reset" }}</span>
        </Clear>
      </div>
      <FileList class="flex flex-wrap gap-2">
        <template #default="{ file, remove }">
          <div
            class="flex max-w-full items-center gap-2 whitespace-nowrap rounded-none border border-line bg-field px-3 py-1.5 font-mono text-moon-12 text-ink"
          >
            <span class="i-lucide:file h-4 w-4 shrink-0 text-muted" />
            <span class="truncate">{{ file.name }}</span>
            <button
              class="i-lucide:x h-3.5 w-3.5 shrink-0 cursor-pointer text-muted hover:text-danger focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
              @click="remove"
            />
          </div>
        </template>
      </FileList>
    </div>
  </Root>
</template>
