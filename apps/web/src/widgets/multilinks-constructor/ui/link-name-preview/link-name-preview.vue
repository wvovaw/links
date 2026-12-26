<script setup lang="ts">
import { UISwitch } from "@links/ui";
import { LinkStatus } from "~shared/api/backend";

import { useConstructorStore } from "../../model";

const { t } = useI18n();
const constructorStore = useConstructorStore();
const { linkName, publishStatus } = storeToRefs(constructorStore);
const { setPublishStatus } = constructorStore;

const baseUrl = useRuntimeConfig().public.baseUrl || useRequestURL().origin;
const url = computed(() => (linkName.value ? new URL(linkName.value, baseUrl) : null));
const published = computed(() => publishStatus.value === LinkStatus.PUBLISHED);

function setPublished(value: boolean) {
  setPublishStatus(value ? LinkStatus.PUBLISHED : LinkStatus.DRAFT);
}
</script>

<template>
  <div class="flex shrink-0 items-center gap-1 sm:gap-2">
    <NuxtLink
      v-if="url"
      :to="url.pathname"
      target="_blank"
      :title="url.href"
      :aria-label="t('constructor.preview')"
      class="hidden min-w-0 items-center gap-1 text-[10px] text-muted transition-colors duration-150 hover:text-accent sm:inline-flex"
    >
      <span class="max-w-32 truncate">{{ url.pathname }}</span>
      <span class="i-lucide:external-link h-3 w-3 shrink-0" aria-hidden="true" />
    </NuxtLink>
    <div class="flex shrink-0 items-center gap-1.5">
      <label for="publish-link-switch" class="hidden text-[9px] text-muted lowercase lg:inline">
        {{ t("constructor.publish") }}
      </label>
      <UISwitch
        id="publish-link-switch"
        :model-value="published"
        size="xs"
        :aria-label="t('constructor.publish')"
        @update:model-value="setPublished"
      />
    </div>
  </div>
</template>
