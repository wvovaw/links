<script setup lang="ts">
import { UIDropdownMenu } from "@links/ui";

import { isNavSectionActive, type NavSection } from "./model/nav-sections";

const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();

const items = computed<{ to: NavSection; label: string; active: boolean }[]>(() => [
  {
    to: "dashboard",
    label: t("shell.nav.dashboard"),
    active: isNavSectionActive("dashboard", route.path, localePath("dashboard")),
  },
  {
    to: "links",
    label: t("shell.nav.links"),
    active: isNavSectionActive("links", route.path, localePath("links")),
  },
  {
    to: "account",
    label: t("shell.nav.account"),
    active: isNavSectionActive("account", route.path, localePath("account")),
  },
]);
</script>

<template>
  <div class="flex min-w-0 items-center gap-3 sm:gap-5">
    <NuxtLinkLocale to="dashboard" class="flex shrink-0 items-center gap-2 text-ink">
      <span class="relative grid h-[22px] w-[22px] shrink-0 place-items-center bg-ink text-surface">
        <span class="i-lucide:link h-3.5 w-3.5" aria-hidden="true" />
        <span class="absolute -top-[3px] -right-[3px] h-[7px] w-[7px] bg-accent" aria-hidden="true" />
      </span>
      <span class="text-moon-14 font-semibold lowercase tracking-tight">links</span>
      <span class="hidden text-moon-10 text-muted sm:inline">/ studio</span>
    </NuxtLinkLocale>

    <nav class="hidden items-center gap-5 md:flex" :aria-label="t('shell.nav.label')">
      <NuxtLinkLocale
        v-for="item of items"
        :key="item.to"
        :to="item.to"
        :aria-current="item.active ? 'page' : undefined"
        class="border-b-2 py-1 text-moon-12 lowercase transition-colors duration-150"
        :class="item.active ? 'border-accent font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'"
      >
        {{ item.label }}
      </NuxtLinkLocale>
    </nav>

    <div class="md:hidden">
      <UIDropdownMenu.Root>
        <UIDropdownMenu.Trigger
          class="inline-grid h-8 w-8 place-items-center border border-transparent text-muted outline-none transition-colors duration-150 hover:(border-line-strong text-ink) focus-visible:(border-accent outline-solid outline-2 outline-offset-2 outline-accent)"
          :aria-label="t('shell.nav.menu')"
        >
          <span class="i-lucide:menu h-4 w-4" aria-hidden="true" />
        </UIDropdownMenu.Trigger>
        <UIDropdownMenu.Content align="start" class="min-w-36">
          <NuxtLinkLocale
            v-for="item of items"
            :key="item.to"
            :to="item.to"
            :aria-current="item.active ? 'page' : undefined"
          >
            <UIDropdownMenu.Item :class="item.active ? 'bg-accent-soft! text-accent!' : ''">
              <UIDropdownMenu.ItemTitle class="lowercase">{{ item.label }}</UIDropdownMenu.ItemTitle>
              <span v-if="item.active" class="i-lucide:check h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </UIDropdownMenu.Item>
          </NuxtLinkLocale>
        </UIDropdownMenu.Content>
      </UIDropdownMenu.Root>
    </div>
  </div>
</template>
