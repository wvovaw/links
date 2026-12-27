<script setup lang="ts">
import { DashboardPage } from "~pages/dashboard";

definePageMeta({
  title: "pages.dashboard.title",
  middleware: "auth",
});
</script>

<template>
  <DashboardPage />
</template>
