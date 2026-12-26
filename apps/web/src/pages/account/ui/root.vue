<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <main class="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
    <header class="flex items-center gap-2 border-b border-line pb-3">
      <span class="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
      <h1 class="text-moon-20 font-semibold">{{ t("account.settings.title") }}</h1>
    </header>
    <div class="grid items-start gap-4 md:grid-cols-[208px_minmax(0,1fr)] md:gap-6">
      <nav class="flex flex-col border border-line bg-surface" :aria-label="t('account.nav.label')">
        <NuxtLinkLocale
          to="account"
          class="flex items-center gap-2 border-l-2 border-transparent px-3 py-2 text-moon-12 text-muted outline-none transition-colors duration-150 hover:(bg-field text-ink) focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
          exact-active-class="border-l-accent! bg-accent-soft! text-ink! font-semibold"
        >
          <span class="i-lucide:user h-3.5 w-3.5" aria-hidden="true" />
          <span class="lowercase">{{ t("account.nav.general") }}</span>
        </NuxtLinkLocale>
        <NuxtLinkLocale
          to="account-danger"
          class="flex items-center gap-2 border-t border-line border-l-2 border-l-transparent px-3 py-2 text-moon-12 text-danger outline-none transition-colors duration-150 hover:bg-accent-soft focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
          exact-active-class="border-l-danger! bg-accent-soft! font-semibold"
        >
          <span class="i-lucide:triangle-alert h-3.5 w-3.5" aria-hidden="true" />
          <span class="lowercase">{{ t("account.nav.danger") }}</span>
        </NuxtLinkLocale>
      </nav>
      <div class="grid min-w-0 gap-6">
        <slot />
      </div>
    </div>
  </main>
</template>
