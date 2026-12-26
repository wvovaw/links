<script setup lang="ts">
import { UISheet } from "@links/ui";
import { VisuallyHidden } from "reka-ui";
import { useConfirmation } from "~shared/ui/confirmation-dialog";

import type { PanelViewId } from "./model/provider";

import { useConstructorStore } from "./model";
import { CONSTRUCTOR_INJECTION_KEY } from "./model/provider";
import { BlockTree } from "./ui/block-tree";
import { Inspector } from "./ui/inspector";
import { DEFAULT_VIEW_ID, PROPERTY_VIEWS } from "./ui/properties-panel/views";
import { Toolbar } from "./ui/toolbar";
import { Workspace } from "./ui/workspace";

const props = defineProps<{
  linkId: string;
}>();

const { t } = useI18n();
const { createConfirmation } = useConfirmation();
const constructorStore = useConstructorStore();
const { setupStore, hasUnsavedChanges } = constructorStore;

await setupStore(props.linkId);

onBeforeRouteLeave(async () => {
  if (hasUnsavedChanges()) {
    const confirm = createConfirmation({
      title: "Changes will be lost",
      subtitle: "You have unsaved changes",
      content: "Do you want to leave the page without save?",
    });
    const { isCanceled } = await confirm();
    if (isCanceled) return false;
  }
  return true;
});

const isMobile = useMediaQuery("(max-width: 767px)");

const activeViewId = ref<PanelViewId>(DEFAULT_VIEW_ID);
const activeView = computed(() => PROPERTY_VIEWS.find((view) => view.id === activeViewId.value) ?? PROPERTY_VIEWS[0]!);
const isPanelOpen = ref(false);
const isTreeOpen = ref(false);
const workspaceRef = ref<InstanceType<typeof Workspace> | null>(null);

function selectView(view: PanelViewId) {
  activeViewId.value = view;
}

/** The tree's add-block action opens the workspace palette, appending after the last block. */
function addBlockFromTree() {
  if (isMobile.value) isTreeOpen.value = false;
  workspaceRef.value?.openPalette(constructorStore.blocks.length);
}

provide(CONSTRUCTOR_INJECTION_KEY, {
  isMobile,
  selectView,
});
</script>

<template>
  <div
    class="flex h-[calc(100vh-var(--navbar-height,48px))] w-full min-w-0 flex-col overflow-hidden bg-canvas text-ink"
  >
    <Toolbar @open-panel="isPanelOpen = true" @open-tree="isTreeOpen = true" />

    <div class="flex min-h-0 flex-1 overflow-hidden">
      <aside
        v-if="!isMobile"
        class="hidden w-[244px] shrink-0 flex-col border-r border-line bg-surface md:flex"
        :aria-label="t('constructor.blocks')"
      >
        <BlockTree @add="addBlockFromTree" />
      </aside>

      <main class="flex min-h-0 min-w-0 flex-1 flex-col">
        <Workspace ref="workspaceRef" />
      </main>

      <aside
        v-if="!isMobile"
        class="hidden w-[336px] shrink-0 flex-col border-l border-line bg-surface md:flex"
        :aria-label="t('constructor.panels')"
      >
        <Inspector :active-view-id="activeViewId" @select="selectView" />
      </aside>
    </div>

    <UISheet.Root v-model:open="isTreeOpen">
      <UISheet.Content side="left" class="flex flex-col gap-0! p-0!">
        <UISheet.Header class="px-3 py-2 pr-10 text-left">
          <UISheet.Title class="text-moon-12! lowercase">{{ t("constructor.blocks") }}</UISheet.Title>
        </UISheet.Header>
        <div class="flex min-h-0 flex-1 flex-col">
          <BlockTree @add="addBlockFromTree" @select="isTreeOpen = false" />
        </div>
      </UISheet.Content>
    </UISheet.Root>

    <UISheet.Root v-model:open="isPanelOpen">
      <UISheet.Content side="bottom" class="flex max-h-[85vh] flex-col gap-0! overflow-hidden p-0!">
        <UISheet.Header class="px-3 py-2 pr-10 text-left">
          <UISheet.Title class="text-moon-12!">{{ activeView.label }}</UISheet.Title>
          <VisuallyHidden>
            <UISheet.Subtitle>{{ t("constructor.panelHint") }}</UISheet.Subtitle>
          </VisuallyHidden>
        </UISheet.Header>
        <div class="flex min-h-0 flex-1 flex-col overflow-hidden">
          <Inspector :active-view-id="activeViewId" @select="selectView" />
        </div>
      </UISheet.Content>
    </UISheet.Root>
  </div>
</template>
