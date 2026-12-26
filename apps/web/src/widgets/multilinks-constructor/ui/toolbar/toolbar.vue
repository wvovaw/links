<script setup lang="ts">
import { useConstructorStore } from "../../model";
import { LinkNamePreview } from "../link-name-preview";
import GoBack from "./controls/go-back.vue";
import Save from "./controls/save.vue";
import Stats from "./controls/stats.vue";
import UndoRedo from "./controls/undo-redo.vue";

const emit = defineEmits<{
  openPanel: [];
  openTree: [];
}>();

const { t } = useI18n();
const store = useConstructorStore();
const { title } = storeToRefs(store);
const isDirty = computed(() => store.hasUnsavedChanges());
const saveStateLabel = computed(() => (isDirty.value ? t("constructor.unsaved") : t("constructor.saved")));
</script>

<template>
  <header
    class="flex h-12 w-full min-w-0 shrink-0 items-center gap-1.5 border-b border-line bg-surface px-2 text-ink sm:gap-2 sm:px-3"
  >
    <GoBack />

    <div class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
      <input
        v-model="title"
        type="text"
        class="min-w-0 max-w-56 flex-1 border-b border-transparent bg-transparent py-0.5 text-moon-12 font-semibold text-ink outline-none transition-colors duration-150 hover:border-line focus-visible:border-accent"
        :aria-label="t('constructor.pageTitle')"
        data-testid="constructor-page-title"
      />
      <LinkNamePreview />
    </div>

    <div class="flex shrink-0 items-center gap-1 sm:gap-1.5">
      <span
        class="inline-flex shrink-0 items-center gap-1"
        role="status"
        aria-live="polite"
        :aria-label="saveStateLabel"
        :title="saveStateLabel"
        :data-state="isDirty ? 'unsaved' : 'saved'"
        data-testid="constructor-save-state"
      >
        <span class="h-1.5 w-1.5 shrink-0" :class="isDirty ? 'bg-accent' : 'bg-success'" aria-hidden="true" />
        <span class="hidden text-moon-9 text-muted lowercase sm:inline">{{ saveStateLabel }}</span>
      </span>
      <UndoRedo />
      <Save />
      <Stats />
      <button
        type="button"
        class="inline-grid h-8 w-8 place-items-center border border-transparent text-muted transition-colors duration-150 outline-none hover:(border-line-strong text-ink) focus-visible:(border-accent outline-solid outline-2 outline-offset-2 outline-accent) md:hidden"
        :aria-label="t('constructor.blocks')"
        :title="t('constructor.blocks')"
        data-testid="constructor-mobile-tree"
        @click="emit('openTree')"
      >
        <span class="i-lucide:panel-left h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="inline-grid h-8 w-8 place-items-center border border-transparent text-muted transition-colors duration-150 outline-none hover:(border-line-strong text-ink) focus-visible:(border-accent outline-solid outline-2 outline-offset-2 outline-accent) md:hidden"
        :aria-label="t('constructor.panels')"
        :title="t('constructor.panels')"
        data-testid="constructor-mobile-panel"
        @click="emit('openPanel')"
      >
        <span class="i-lucide:sliders-horizontal h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>
