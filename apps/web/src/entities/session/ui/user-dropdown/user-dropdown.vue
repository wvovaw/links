<script setup lang="ts">
import { UIAvatar, UIDropdownMenu } from "@links/ui";

import { useSessionStore } from "../../model";

const sessionStore = useSessionStore();
const { user } = storeToRefs(sessionStore);

const isOpen = ref(false);
</script>

<template>
  <UIDropdownMenu.Root v-model:open="isOpen">
    <UIDropdownMenu.Trigger
      :aria-label="user?.name"
      class="inline-flex h-8 items-center gap-2 border border-transparent px-1.5 font-mono text-moon-12 text-ink outline-none transition-colors duration-150 hover:(border-line-strong) focus-visible:(border-accent outline-solid outline-2 outline-offset-2 outline-accent) data-[state=open]:border-line-strong"
    >
      <UIAvatar.Root size="xs" shape="square" class="h-6! w-6!">
        <UIAvatar.Image v-if="user?.avatarUrl" :src="user.avatarUrl" :alt="user.name" />
        <UIAvatar.Fallback class="text-moon-10 font-semibold">{{ user?.name?.slice(0, 2) }}</UIAvatar.Fallback>
      </UIAvatar.Root>
      <span class="hidden max-w-[10rem] truncate sm:inline">{{ user?.name }}</span>
      <span
        class="i-lucide:chevron-down h-3.5 w-3.5 text-muted transition-transform duration-150"
        :class="{ 'rotate-180': isOpen }"
        aria-hidden="true"
      />
    </UIDropdownMenu.Trigger>
    <UIDropdownMenu.Content align="end" :side-offset="8">
      <slot />
    </UIDropdownMenu.Content>
  </UIDropdownMenu.Root>
</template>
