<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import Dropzone from "./namespace/Dropzone.vue";
import FileList from "./namespace/FileList.vue";
import Root from "./namespace/Root.vue";

const props = defineProps<{
  modelValue?: File | File[] | null;
  multiple?: boolean;
  accept?: string;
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
    class="flex flex-col gap-3"
    @update:model-value="(e) => emits('update:modelValue', e)"
    @change="(e) => emits('change', e)"
  >
    <Dropzone v-slot="{ isOver }">
      <div
        class="grid min-h-32 w-full cursor-pointer place-content-center rounded-none border-2 border-dashed p-4 transition-colors duration-150 motion-reduce:transition-none"
        :class="[isOver ? 'border-accent bg-accent-soft' : 'border-line-strong bg-field hover:border-accent']"
      >
        <div class="flex flex-col items-center gap-3">
          <span class="i-lucide:file-plus h-10 w-10 text-muted" />
          <div class="flex flex-col items-center gap-1">
            <span class="font-mono font-medium text-moon-14 text-ink">Upload File{{ multiple ? "s" : "" }}</span>
            <span class="font-mono text-moon-12 text-muted">Or drag'n'drop here</span>
          </div>
        </div>
      </div>
    </Dropzone>
    <FileList class="flex flex-col gap-1">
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
  </Root>
</template>
