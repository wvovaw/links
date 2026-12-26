<script setup lang="ts">
import type { FormSubmission } from "~shared/api/backend";

import { LinksApi } from "~shared/api/backend";

import { useConstructorStore } from "../../model";

const props = defineProps<{
  blockId: string;
}>();

const { linkId } = storeToRefs(useConstructorStore());
const { t } = useI18n();

/**
 * Read when the panel opens and again whenever another block is selected: the panel is mounted once for the
 * whole editor, so a block's messages must not stay on screen under its neighbour's name.
 *
 * A read that fails is not an empty page: "no submissions yet" would tell the owner nobody wrote to them
 * while the truth is that nothing could be asked. Both states are written out; neither is a spinner.
 */
const submissions = ref<FormSubmission[]>([]);
const failed = ref(false);

async function load() {
  const id = linkId.value;

  if (!id) {
    submissions.value = [];
    failed.value = false;
    return;
  }

  const { submissions: rows, failed: unread } = await LinksApi.getLinkSubmissions(id, props.blockId);
  submissions.value = rows;
  failed.value = unread;
}

watch([() => props.blockId, linkId], load, { immediate: true });

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <p class="font-mono text-moon-10 text-muted">{{ t("constructor.submissions.note") }}</p>

    <p v-if="failed" class="border border-danger bg-field px-2 py-1.5 font-mono text-moon-11 text-danger">
      {{ t("constructor.submissions.failed") }}
    </p>
    <p v-else-if="submissions.length === 0" class="font-mono text-moon-11 text-muted">
      {{ t("constructor.submissions.empty") }}
    </p>
    <ul v-else class="flex flex-col gap-2">
      <li
        v-for="submission of submissions"
        :key="submission.id"
        class="flex flex-col gap-1 rounded-none border border-line border-s-2 border-s-accent bg-field px-2 py-2"
      >
        <span class="font-mono text-moon-9 text-muted">{{ formatDate(submission.createdAt) }}</span>
        <span v-if="submission.payload.name" class="font-mono text-moon-12 font-semibold break-words text-ink">
          {{ submission.payload.name }}
        </span>
        <span class="font-mono text-moon-11 break-all text-ink">{{ submission.payload.email }}</span>
        <span v-if="submission.payload.message" class="font-mono text-moon-11 whitespace-pre-line break-words text-ink">
          {{ submission.payload.message }}
        </span>
      </li>
    </ul>
  </div>
</template>
