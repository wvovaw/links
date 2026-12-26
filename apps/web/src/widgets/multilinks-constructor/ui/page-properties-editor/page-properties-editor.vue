<script setup lang="ts">
import { UIInput, UIInputLabel, UISeparator } from "@links/ui";

import { useConstructorStore } from "../../model";
import { OptionsSection } from "../options-section";

const constructorStore = useConstructorStore();
const { title } = storeToRefs(constructorStore);
const { t } = useI18n();
</script>

<template>
  <OptionsSection :title="t('constructor.page.properties')">
    <div>
      <UIInputLabel for="page-title-input" class="lowercase">{{ t("constructor.pageTitle") }}</UIInputLabel>
      <UIInput id="page-title-input" v-model="title" class="w-full max-w-full" />
    </div>
  </OptionsSection>
  <UISeparator />
</template>
