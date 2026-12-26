<script setup lang="ts">
import type { PageTheme } from "@links/blocks";

import { BACKGROUND_PRESETS, BUTTON_VARIANTS, COLOR_SCHEMES, DEFAULT_PAGE_THEME, FONT_PRESETS } from "@links/blocks";
import { UIInput, UISelect, UISlider } from "@links/ui";

import { useConstructorStore } from "../../model";
import { OptionsSection } from "../options-section";

const constructorStore = useConstructorStore();
const { theme } = storeToRefs(constructorStore);
const { setTheme } = constructorStore;
const { t, te } = useI18n();

/** A page without a stored theme shows the default one; the first edit makes that theme real. */
const shownTheme = computed(() => theme.value ?? DEFAULT_PAGE_THEME);

const ACCENT_PRESETS = ["#2563eb", "#d63218", "#1b7a4b", "#7c3aed", "#f59e0b", "#111111"];

const fontLabelKeys: Record<PageTheme["fontPreset"], string> = {
  "dm-sans": "constructor.theme.font.dmSans",
  "system": "constructor.theme.font.system",
};

function setOverlay(value: number[]) {
  setTheme({ overlayOpacity: value[0] ?? 0 });
}

function setRadius(value: number[]) {
  setTheme({ radius: value[0] ?? 0 });
}

function setFont(value: string | number) {
  setTheme({ fontPreset: String(value) as PageTheme["fontPreset"] });
}

function setButtonVariant(value: string | number) {
  setTheme({ buttonVariant: String(value) as PageTheme["buttonVariant"] });
}

function setColorScheme(value: string | number) {
  setTheme({ colorScheme: String(value) as PageTheme["colorScheme"] });
}

function isActiveAccent(color: string) {
  return shownTheme.value.accent.toLowerCase() === color.toLowerCase();
}

function backgroundLabel(id: string) {
  const key = `constructor.theme.background.${id}`;
  return te(key) ? t(key) : id;
}
</script>

<template>
  <div class="flex flex-col pb-10">
    <OptionsSection :title="t('constructor.theme.background')">
      <div class="grid grid-cols-4 gap-1.5">
        <button
          v-for="(preset, id) of BACKGROUND_PRESETS"
          :key="id"
          type="button"
          class="aspect-square w-full cursor-pointer rounded-none border border-line-strong transition-colors duration-150 focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
          :class="
            shownTheme.backgroundPreset === id
              ? 'border-accent outline-solid outline-2 outline-offset-2 outline-accent'
              : 'hover:border-ink'
          "
          :style="preset"
          :aria-label="backgroundLabel(id)"
          :aria-pressed="shownTheme.backgroundPreset === id"
          :title="backgroundLabel(id)"
          data-testid="theme-background-swatch"
          @click="setTheme({ backgroundPreset: id })"
        />
      </div>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.scrim')">
      <div class="flex items-center gap-3">
        <UISlider
          class="flex-1"
          :aria-label="t('constructor.theme.scrim')"
          :model-value="[shownTheme.overlayOpacity]"
          :min="0"
          :max="1"
          :step="0.05"
          @update:model-value="setOverlay"
        />
        <span class="w-9 shrink-0 text-right font-mono text-moon-10 text-muted">
          {{ Math.round(shownTheme.overlayOpacity * 100) }}%
        </span>
      </div>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.radius')">
      <div class="flex items-center gap-3">
        <UISlider
          class="flex-1"
          :aria-label="t('constructor.theme.radius')"
          :model-value="[shownTheme.radius]"
          :min="0"
          :max="40"
          :step="1"
          @update:model-value="setRadius"
        />
        <span class="w-9 shrink-0 text-right font-mono text-moon-10 text-muted">{{ shownTheme.radius }}px</span>
      </div>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.accent')">
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="color of ACCENT_PRESETS"
          :key="color"
          type="button"
          class="h-8 w-8 cursor-pointer rounded-none border border-line-strong transition-colors duration-150 focus-visible:(outline-solid outline-2 outline-offset-2 outline-accent)"
          :class="
            isActiveAccent(color)
              ? 'border-accent outline-solid outline-2 outline-offset-2 outline-accent'
              : 'hover:border-ink'
          "
          :style="{ backgroundColor: color }"
          :aria-label="color"
          :aria-pressed="isActiveAccent(color)"
          :title="color"
          data-testid="theme-accent-chip"
          @click="setTheme({ accent: color })"
        />
      </div>
      <div class="flex flex-row gap-2">
        <input
          class="theme-editor__color"
          type="color"
          :aria-label="t('constructor.theme.accent')"
          :value="shownTheme.accent"
          @input="(event) => setTheme({ accent: (event.target as HTMLInputElement).value })"
        />
        <UIInput
          id="theme-accent-input"
          :model-value="shownTheme.accent"
          :aria-label="t('constructor.theme.accentHex')"
          full-width
          @update:model-value="(value) => setTheme({ accent: String(value) })"
        />
      </div>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.text')">
      <div class="flex flex-row gap-2">
        <input
          class="theme-editor__color"
          type="color"
          :aria-label="t('constructor.theme.text')"
          :value="shownTheme.text"
          @input="(event) => setTheme({ text: (event.target as HTMLInputElement).value })"
        />
        <UIInput
          id="theme-text-input"
          :model-value="shownTheme.text"
          :aria-label="t('constructor.theme.textHex')"
          full-width
          @update:model-value="(value) => setTheme({ text: String(value) })"
        />
      </div>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.font')">
      <UISelect
        :aria-label="t('constructor.theme.font')"
        :model-value="shownTheme.fontPreset"
        @update:model-value="setFont"
      >
        <option v-for="preset of FONT_PRESETS" :key="preset" :value="preset">
          {{ t(fontLabelKeys[preset]) }}
        </option>
      </UISelect>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.buttonStyle')">
      <UISelect
        :aria-label="t('constructor.theme.buttonStyle')"
        :model-value="shownTheme.buttonVariant"
        @update:model-value="setButtonVariant"
      >
        <option v-for="variant of BUTTON_VARIANTS" :key="variant" :value="variant">
          {{ t(`constructor.theme.button.${variant}`) }}
        </option>
      </UISelect>
    </OptionsSection>

    <OptionsSection :title="t('constructor.theme.colorScheme')">
      <UISelect
        :aria-label="t('constructor.theme.colorScheme')"
        :model-value="shownTheme.colorScheme"
        @update:model-value="setColorScheme"
      >
        <option v-for="scheme of COLOR_SCHEMES" :key="scheme" :value="scheme">
          {{ t(`constructor.theme.scheme.${scheme}`) }}
        </option>
      </UISelect>
    </OptionsSection>
  </div>
</template>

<style scoped>
.theme-editor__color {
  appearance: none;
  background: none;
  border: 1px solid var(--line-strong);
  border-radius: 0;
  cursor: pointer;
  width: 2.5rem;
  height: 2.5rem;
  overflow: hidden;
}
.theme-editor__color:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.theme-editor__color::-webkit-color-swatch-wrapper {
  padding: 0;
}
.theme-editor__color::-webkit-color-swatch {
  border: 0;
  border-radius: 0;
}
.theme-editor__color::-moz-color-swatch {
  border: 0;
  border-radius: 0;
}
</style>
