<template>
  <nav class="h-4rem w-full flex-inline flex-content-between border-(b-1 line) bg-canvas px-8 py-3 text-ink">
    <div class="w-fit flex justify-between">
      <slot name="left" />
    </div>
    <div class="w-full flex justify-end">
      <slot name="right" />
    </div>
  </nav>
</template>
