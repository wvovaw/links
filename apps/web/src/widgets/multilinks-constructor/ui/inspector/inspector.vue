<script setup lang="ts">
import { UIScrollArea } from "@links/ui";

import type { PanelViewId } from "../../model/provider";

import { PROPERTY_VIEWS } from "../properties-panel/views";

const props = defineProps<{ activeViewId: PanelViewId }>();
const emit = defineEmits<{ select: [view: PanelViewId] }>();

const { t } = useI18n();

const activeView = computed(() => PROPERTY_VIEWS.find((view) => view.id === props.activeViewId) ?? PROPERTY_VIEWS[0]!);
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col bg-surface">
    <div
      class="flex shrink-0 items-stretch gap-4 border-b border-line px-3"
      role="group"
      :aria-label="t('constructor.panels')"
    >
      <button
        v-for="view of PROPERTY_VIEWS"
        :key="view.id"
        type="button"
        class="-mb-px border-b-2 pt-2 pb-1.5 text-moon-10 lowercase transition-colors duration-150 outline-none focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
        :class="
          view.id === activeViewId
            ? 'border-accent font-semibold text-ink'
            : 'border-transparent text-muted hover:text-ink'
        "
        :aria-label="view.label"
        :aria-pressed="view.id === activeViewId"
        data-testid="property-view-button"
        @click="emit('select', view.id)"
      >
        {{ t(`constructor.views.${view.id}`) }}
      </button>
    </div>
    <UIScrollArea orientation="vertical" class="min-h-0 flex-1" bar-class="rounded-none" thumb-class="bg-muted">
      <component :is="activeView.component" />
    </UIScrollArea>
  </div>
</template>
