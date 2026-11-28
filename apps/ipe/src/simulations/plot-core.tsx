import { resolveColor, useThemeRevision } from "./theme";
import { useRef, useEffect } from "react";
import * as echarts from "echarts/core";
import { LineChart, ScatterChart, BarChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  MarkLineComponent,
} from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import type { Locale } from "./types";
import { MathExpression } from '@tutor/core';
import katex from 'katex';
echarts.use([
  LineChart,
  ScatterChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  MarkLineComponent,
  SVGRenderer,
]);
export type Series = {
  name: string;
  nameMath?: string;
  data: number[][];
  color?: string;
  dashed?: boolean;
  type?: "line" | "scatter" | "bar";
};
export function Plot({
  series,
  xLabel,
  yLabel,
  xMath,
  yMath,
  height = 200,
  xMin,
  xMax,
  yMin,
  yMax,
  locale,
}: {
  series: Series[];
  xLabel: string;
  yLabel: string;
  xMath?: string;
  yMath?: string;
  height?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  locale: Locale;
}) {
  const revision = useThemeRevision();
  const ref = useRef<HTMLDivElement>(null);
  const chart = useRef<echarts.EChartsType | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    chart.current = echarts.init(ref.current, undefined, { renderer: "svg" });
    const resize = new ResizeObserver(() => chart.current?.resize());
    resize.observe(ref.current);
    return () => {
      resize.disconnect();
      chart.current?.dispose();
      chart.current = null;
    };
  }, []);
  useEffect(() => {
    chart.current?.setOption(
      {
        animation: false,
        textStyle: { fontFamily: getComputedStyle(document.documentElement).getPropertyValue("--font-sans"), fontSize: 12, color: resolveColor("var(--foreground)") },
        grid: { left: 44, right: 20, top: 34, bottom: 39 },
        tooltip: {
          trigger: "axis",
          confine: true,
          backgroundColor: resolveColor("var(--popover)"),
          borderColor: resolveColor("var(--input)"),
          textStyle: { color: resolveColor("var(--popover-foreground)") },
          formatter: (entries: unknown) => {
            const rows = (Array.isArray(entries) ? entries : [entries]) as Array<{ seriesIndex: number; value: number[]; axisValue?: number }>;
            const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
            const format = (value: number) => new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 4 }).format(value);
            const axis = rows[0]?.axisValue ?? rows[0]?.value[0];
            const axisName = xMath ? katex.renderToString(xMath, { throwOnError: false, trust: false, strict: false }) : escape(xLabel);
            const heading = Number.isFinite(axis) ? `<div>${axisName}: ${escape(format(axis))}</div>` : '';
            return heading + rows.map(row => {
              const item = series[row.seriesIndex];
              if (!item) return '';
              const name = item.nameMath ? katex.renderToString(item.nameMath, { throwOnError: false, trust: false, strict: false }) : escape(item.name);
              const value = format(row.value[1]);
              return `<div>${name}: ${escape(value)}</div>`;
            }).join('');
          },
        },
        xAxis: {
          type: "value",
          name: '',
          nameLocation: "middle",
          nameGap: 24,
          min: xMin,
          max: xMax,
          axisLine: { show: true, lineStyle: { color: resolveColor("var(--border)") } },
          axisTick: { show: false },
          splitLine: { lineStyle: { color: resolveColor("var(--border)") } },
          axisLabel: { color: resolveColor("var(--muted-foreground)"), hideOverlap: true },
        },
        yAxis: {
          type: "value",
          name: '',
          nameGap: 12,
          min: yMin,
          max: yMax,
          splitNumber: 4,
          axisLine: { show: false },
          axisLabel: { color: resolveColor("var(--muted-foreground)"), hideOverlap: true },
          splitLine: { lineStyle: { color: resolveColor("var(--border)") } },
        },
        series: series.map((s, i) => ({
          name: s.name,
          type: s.type ?? "line",
          data: s.data.map(point => point.map(value => Number.isFinite(value) ? value : null)),
          showSymbol: s.type === "scatter",
          symbolSize: 7,
          lineStyle: {
            width: 2,
            color: resolveColor(s.color ?? ["var(--primary)", "var(--muted-foreground)", "var(--warning)"][i % 3]),
            type: s.dashed ? "dashed" : "solid",
          },
          itemStyle: {
            color: resolveColor(s.color ?? ["var(--primary)", "var(--muted-foreground)", "var(--warning)"][i % 3]),
          },
          emphasis: { disabled: true },
        })),
      },
      { notMerge: true },
    );
  }, [series, xLabel, yLabel, xMath, xMin, xMax, yMin, yMax, locale, revision]);
  return (
    <div className="ipe-plot"
      style={{ height, width: "100%", position: 'relative' }}
      role="img"
      aria-label={`${yLabel} / ${xLabel}. ${series.map((s) => s.name).join(", ")}`}
    >
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div className="ipe-plot-y-label">{yMath ? <MathExpression latex={yMath} /> : yLabel}</div>
      <div className="ipe-plot-x-label">{xMath ? <MathExpression latex={xMath} /> : xLabel}</div>
    </div>
  );
}
