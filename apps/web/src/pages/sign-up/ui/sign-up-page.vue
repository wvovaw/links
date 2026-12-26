<script setup lang="ts">
import { UICard } from "@links/ui";
import { SignUpForm } from "~features/auth";

const { t } = useI18n();
</script>

<template>
  <main class="flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
    <div class="w-full max-w-sm">
      <UICard.Root>
        <div class="border-b border-line p-5">
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
            <h1 class="text-moon-20 font-semibold">{{ t("auth.signUp.title") }}</h1>
          </div>
          <p class="mt-2 text-moon-12 text-muted">{{ t("auth.signUp.description") }}</p>
        </div>
        <div class="p-5">
          <SignUpForm />
        </div>
        <div class="border-t border-line bg-field px-5 py-4">
          <p class="text-center text-moon-12 text-muted">
            {{ t("auth.signUp.haveAccount") }}
            <NuxtLinkLocale
              to="sign-in"
              class="font-medium text-accent underline-offset-4 outline-none hover:underline focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
            >
              {{ t("auth.signUp.signIn") }}
            </NuxtLinkLocale>
          </p>
        </div>
      </UICard.Root>
    </div>
  </main>
</template>
