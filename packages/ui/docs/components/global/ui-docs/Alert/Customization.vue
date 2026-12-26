<script setup lang="ts">
import { UIAlert } from "~ui/Alert";
import { UIButton } from "~ui/Button";

import PreviewFrame from "../PreviewFrame.vue";
</script>

<template>
  <PreviewFrame variant="outline">
    <UIAlert.Root class="bg-line">
      <UIAlert.Title>
        <span class="i-lucide:info text-moon-18" />
        Example 1
      </UIAlert.Title>
      <UIAlert.Description>With custom background color</UIAlert.Description>
      <UIAlert.Actions>
        <UIButton icon="i-lucide:x" variant="ghost" size="xs" />
      </UIAlert.Actions>
    </UIAlert.Root>

    <UIAlert.Root class="border border-line">
      <UIAlert.Title>
        <span class="i-lucide:info text-moon-18" />
        Example 2
      </UIAlert.Title>
      <UIAlert.Description>Outline with border</UIAlert.Description>
      <UIAlert.Actions>
        <UIButton icon="i-lucide:x" variant="ghost" size="xs" />
      </UIAlert.Actions>
    </UIAlert.Root>

    <UIAlert.Root class="border border-danger text-danger bg-accent-soft!">
      <UIAlert.Title>
        <span class="i-lucide:alert-octagon text-moon-18" />
        Example 3
      </UIAlert.Title>
      <UIAlert.Description>Danger variant</UIAlert.Description>
      <UIAlert.Actions>
        <UIButton icon="i-lucide:x" variant="outline" size="xs" color="chichi" />
      </UIAlert.Actions>
    </UIAlert.Root>
  </PreviewFrame>
</template>
