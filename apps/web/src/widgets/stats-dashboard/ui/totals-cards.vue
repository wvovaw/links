<script setup lang="ts">
import type { StatsPoint, StatsTotals } from "~shared/api/backend";

import { UICard } from "@links/ui";

import type { SparkMetric } from "../model/chart-rows";
import type { StatsRangePreset } from "../model/fill-days";

import { countDelta, type MetricDelta, pointsDelta } from "../model/delta";
import SeriesChart from "./series-chart.vue";

const props = defineProps<{
  totals: StatsTotals;
  /** The same window immediately before this one; absent or `null` when the range has no bounds. */
  previous?: StatsTotals | null;
  /** The overview shows CTR too: its rate is clicks ÷ views across the pages, not an average of rates. */
  showCtr?: boolean;
  /**
   * The range's series and the window it was asked with — both or neither, because a sparkline fills the
   * range's quiet days and the window is what tells it which days those are. Omitted, the cards carry
   * numbers alone.
   */
  series?: { points: StatsPoint[]; preset: StatsRangePreset; now: Date };
}>();

const { t } = useI18n();

const ARROWS: Record<MetricDelta["direction"], string> = { up: "↑", down: "↓", flat: "→" };

const TONES: Record<MetricDelta["direction"], string> = {
  up: "text-success",
  down: "text-danger",
  flat: "text-muted",
};

/** With no visits there is no rate: a dash on the card, and a zero rate that pointsDelta refuses as a baseline. */
function rateOf(totals: StatsTotals): number {
  return totals.views ? totals.clicks / totals.views : 0;
}

const metrics = computed(() => {
  const previous = props.previous ?? null;
  const rate = rateOf(props.totals);

  return [
    {
      id: "clicks",
      spark: "clicks" as SparkMetric,
      label: t("stats.totals.clicks"),
      icon: "i-lucide:mouse-pointer-click",
      value: String(props.totals.clicks),
      delta: previous ? countDelta(props.totals.clicks, previous.clicks) : null,
    },
    {
      id: "visitors",
      spark: "visitors" as SparkMetric,
      label: t("stats.totals.visitors"),
      icon: "i-lucide:users",
      value: String(props.totals.visitors),
      delta: previous ? countDelta(props.totals.visitors, previous.visitors) : null,
    },
    ...(props.showCtr
      ? [
          {
            id: "ctr",
            spark: "ctr" as SparkMetric,
            label: t("stats.totals.ctr"),
            icon: "i-lucide:percent",
            value: props.totals.views ? `${Math.round(rate * 100)}%` : "—",
            delta: previous ? pointsDelta(rate, rateOf(previous)) : null,
          },
        ]
      : []),
    {
      id: "views",
      spark: "views" as SparkMetric,
      label: t("stats.totals.views"),
      icon: "i-lucide:eye",
      value: String(props.totals.views),
      delta: previous ? countDelta(props.totals.views, previous.views) : null,
    },
  ];
});

/** The primary metric gets the ink tile; the rest are quiet surface tiles beside it. */
const grid = computed(() => (metrics.value.length === 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"));
</script>

<template>
  <!--
    Four across only where a card fits: it carries an icon, a wrapped label and the range's line, and a
    narrower window would rather stack them two by two than scroll the page sideways.
  -->
  <dl class="grid grid-cols-2 gap-3 lg:gap-4" :class="grid">
    <UICard.Root
      v-for="metric of metrics"
      :key="metric.id"
      :data-metric="metric.id"
      class="relative min-w-0 overflow-hidden"
      :class="metric.id === 'views' ? 'col-span-2 border-ink! bg-ink! text-canvas!' : 'bg-surface'"
    >
      <span v-if="metric.id === 'views'" class="absolute right-0 top-0 h-2.5 w-2.5 bg-accent" aria-hidden="true" />
      <UICard.Body class="flex min-w-0 items-start gap-3 p-4!">
        <span
          :class="[metric.icon, metric.id === 'views' ? 'border-canvas text-canvas' : 'border-line bg-field text-ink']"
          class="flex size-8 shrink-0 items-center justify-center border text-moon-14"
          aria-hidden="true"
        />
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <dt class="text-moon-12" :class="metric.id === 'views' ? 'text-canvas opacity-70' : 'text-muted'">
            {{ metric.label }}
          </dt>
          <dd class="flex flex-col gap-1">
            <span
              class="font-semibold tabular-nums tracking-tight"
              :class="metric.id === 'views' ? 'text-moon-32' : 'text-moon-24'"
            >
              {{ metric.value }}
            </span>
            <span
              v-if="metric.delta"
              data-delta
              class="self-start text-moon-12 font-medium"
              :class="metric.id === 'views' ? 'text-canvas' : TONES[metric.delta.direction]"
              :title="t('stats.totals.previous')"
            >
              {{ ARROWS[metric.delta.direction] }} {{ `${metric.delta.value > 0 ? "+" : ""}${metric.delta.value}%` }}
            </span>
          </dd>
        </div>
        <!-- A phone's two-column card has no room for the line; the number is what it must keep. -->
        <SeriesChart
          v-if="series"
          compact
          class="ms-auto hidden shrink-0 self-center sm:block"
          :class="metric.id === 'views' ? 'text-canvas!' : ''"
          :points="series.points"
          :preset="series.preset"
          :now="series.now"
          :metric="metric.spark"
        />
      </UICard.Body>
    </UICard.Root>
  </dl>
</template>
