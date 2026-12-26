<script setup lang="ts">
import type { BlockProperty, IBlockPropertyBoolean, IBlockPropertyDate, IBlockVisibility } from "@links/blocks";

import { UIButton, UISeparator } from "@links/ui";
import { groupBy } from "~shared/lib/utils";
import { SpiralArrow } from "~shared/ui/doodles";

import { useConstructorStore } from "../../model";
import { BlockStats } from "../block-stats";
import { OptionsSection } from "../options-section";
import { SubmissionsList } from "../submissions-list";
import { fieldsMap } from "./fields";
import BooleanField from "./fields/boolean-field.vue";
import DateField from "./fields/date-field.vue";

const constructorStore = useConstructorStore();
const { selectedBlockId } = storeToRefs(constructorStore);
const { getBlock, removeBlock } = constructorStore;
const { t } = useI18n();

const groupByGroupName = groupBy<BlockProperty>(["group"]);
const groupedProperties = computed(() => {
  const block = selectedBlockId.value ? getBlock(selectedBlockId.value) : null;
  const gp = groupByGroupName(Object.values(block?.properties ?? {}));
  return gp;
});

const selectedBlock = computed(() => (selectedBlockId.value ? getBlock(selectedBlockId.value) : undefined));

/** The two blocks a visitor writes into: their messages are read here, in the editor of a page's block. */
const formBlockNames = ["ContactForm", "EmailCapture"];
const isFormBlock = computed(() => formBlockNames.includes(selectedBlock.value?.name ?? ""));

/**
 * The visibility controls reuse the property fields, so each needs a descriptor: only the label and
 * `withTime` are read. A schedule is not a property, which is why these are not part of the block.
 */
const hiddenField = computed<IBlockPropertyBoolean>(() => ({
  id: 0,
  type: "boolean",
  label: t("constructor.visibility.hidden"),
  variant: "switch",
  defaultValue: false,
}));
const fromField = computed<IBlockPropertyDate>(() => ({
  id: 0,
  type: "date",
  label: t("constructor.visibility.from"),
  withTime: true,
  defaultValue: null,
}));
const toField = computed<IBlockPropertyDate>(() => ({
  id: 0,
  type: "date",
  label: t("constructor.visibility.to"),
  withTime: true,
  defaultValue: null,
}));

/**
 * A schedule lives on the block, so it is written there rather than through a property. A cleared
 * bound is deleted instead of stored as an empty string, which `isBlockVisible` would ignore anyway.
 */
function setVisibilityBound(bound: "from" | "to", value: string | undefined) {
  const block = selectedBlock.value;
  if (!block) return;

  const visibility: IBlockVisibility = { ...block.visibility };
  if (value) visibility[bound] = value;
  else delete visibility[bound];
  block.visibility = visibility;
}

const hidden = computed({
  get: () => selectedBlock.value?.visibility?.hidden ?? false,
  set: (value: boolean) => {
    const block = selectedBlock.value;
    if (block) block.visibility = { ...block.visibility, hidden: value };
  },
});
const from = computed({
  get: () => selectedBlock.value?.visibility?.from,
  set: (value: string | undefined) => setVisibilityBound("from", value),
});
const to = computed({
  get: () => selectedBlock.value?.visibility?.to,
  set: (value: string | undefined) => setVisibilityBound("to", value),
});
</script>

<template>
  <template v-if="selectedBlockId">
    <template v-for="(group, name) of groupedProperties" :key="name">
      <OptionsSection :title="name ? name : t('constructor.other')">
        <div v-for="field of group" :key="field.id">
          <component
            :is="fieldsMap[field.type]"
            :id="`${name}-field-${field.id}`"
            v-model="field.value"
            :field="field"
          />
        </div>
      </OptionsSection>
      <UISeparator />
    </template>
    <template v-if="isFormBlock && selectedBlockId">
      <OptionsSection :title="t('constructor.submissions')">
        <SubmissionsList :block-id="selectedBlockId" />
      </OptionsSection>
      <UISeparator />
    </template>
    <OptionsSection :title="t('constructor.statistics')">
      <BlockStats :block-id="selectedBlockId" />
    </OptionsSection>
    <UISeparator />
    <OptionsSection :title="t('constructor.visibility')">
      <BooleanField id="visibility-hidden" v-model="hidden" :field="hiddenField" />
      <DateField id="visibility-from" v-model="from" :field="fromField" />
      <DateField id="visibility-to" v-model="to" :field="toField" />
    </OptionsSection>
    <UISeparator />
    <div class="p-3">
      <UIButton
        full-width
        variant="outline"
        icon="i-lucide:trash-2"
        icon-pos="left"
        class="lowercase border-danger! text-danger! hover:bg-accent-soft!"
        @click="removeBlock(selectedBlockId)"
      >
        {{ t("constructor.delete") }}
      </UIButton>
    </div>
  </template>
  <div v-else class="flex w-full flex-col items-center gap-4 px-4 py-10 text-center">
    <p class="font-mono text-moon-10 text-muted lowercase">{{ t("constructor.selectBlock") }}</p>
    <SpiralArrow class="w-1/2 text-line-strong" aria-hidden="true" />
  </div>
</template>
