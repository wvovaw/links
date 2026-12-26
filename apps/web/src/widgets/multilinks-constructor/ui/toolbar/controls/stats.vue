<script setup lang="ts">
import { UIButton, UITooltip } from "@links/ui";

import { useConstructorStore } from "../../../model";

const { t } = useI18n();
const { linkId } = storeToRefs(useConstructorStore());
</script>

<template>
  <UITooltip attach-side="bottom">
    <template #trigger>
      <NuxtLinkLocale
        :to="{ name: 'links-id-stats', params: { id: linkId } }"
        :aria-label="t('constructor.stats')"
        data-testid="constructor-stats"
      >
        <UIButton icon="i-lucide:chart-no-axes-column" variant="ghost" size="sm" as="span" />
      </NuxtLinkLocale>
    </template>
    <template #content>{{ t("constructor.stats") }}</template>
  </UITooltip>
</template>
