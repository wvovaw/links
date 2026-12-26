<template>
  <div class="phone-frame">
    <div class="phone-screen">
      <div class="phone-artboard">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone-frame {
  position: relative;
  display: inline-block;
  padding: 8px;
  margin: 0 auto;
  border: 1px solid var(--line-strong);
  background-color: var(--surface);
}
.phone-frame::before,
.phone-frame::after {
  content: "";
  position: absolute;
  width: 10px;
  height: 10px;
  border-color: var(--accent);
  border-style: solid;
  pointer-events: none;
}
.phone-frame::before {
  top: -5px;
  left: -5px;
  border-width: 1px 0 0 1px;
}
.phone-frame::after {
  right: -5px;
  bottom: -5px;
  border-width: 0 1px 1px 0;
}
.phone-screen {
  border: 1px solid var(--line);
  background-color: var(--surface);
}
.phone-artboard {
  width: 342px;
  min-height: 552px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
}
</style>
