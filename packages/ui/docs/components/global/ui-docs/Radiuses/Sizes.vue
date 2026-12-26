<script setup lang="ts">
import UtilityTag from "../UtilityTag";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <div class="flex flex-col items-center gap-4">
      <UtilityTag> rounded-none </UtilityTag>
      <div class="grid h-24 w-24 place-content-center border-(2 line) bg-field rounded-none">0px</div>
    </div>

    <div class="flex flex-col items-center gap-4">
      <UtilityTag> rounded-console </UtilityTag>
      <div class="grid h-24 w-24 place-content-center border-(2 line) bg-field rounded-console">0px</div>
    </div>
  </div>
</template>
