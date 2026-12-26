<script setup lang="ts">
import { UIDropdownMenu } from "@links/ui";
import { SignOutButton } from "~features/auth";

const { t } = useI18n();
</script>

<template>
  <NuxtLinkLocale to="account">
    <UIDropdownMenu.Item>
      <UIDropdownMenu.ItemTitle>{{ t("shell.nav.account") }}</UIDropdownMenu.ItemTitle>
      <UIDropdownMenu.ItemIcon icon="i-lucide:user" />
    </UIDropdownMenu.Item>
  </NuxtLinkLocale>

  <UIDropdownMenu.Separator />

  <UIDropdownMenu.Item>
    <UIDropdownMenu.ItemTitle>
      <SignOutButton>{{ t("shell.signOut") }}</SignOutButton>
    </UIDropdownMenu.ItemTitle>
    <UIDropdownMenu.ItemIcon icon="i-lucide:log-out" />
  </UIDropdownMenu.Item>
</template>
