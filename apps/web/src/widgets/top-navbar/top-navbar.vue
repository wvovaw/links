<template>
  <header class="h-12 w-full shrink-0 border-b border-line bg-surface text-ink">
    <div class="flex h-full w-full items-center gap-3 px-3 sm:px-4 lg:px-6">
      <div class="flex min-w-0 items-center gap-3 sm:gap-5">
        <slot name="left" />
      </div>
      <div class="ms-auto flex shrink-0 items-center gap-1 sm:gap-1.5">
        <slot name="right" />
      </div>
    </div>
  </header>
</template>

<style>
:root {
  --navbar-height: 48px;
}
</style>
