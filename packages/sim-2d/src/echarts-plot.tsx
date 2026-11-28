import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { LineChart, ScatterChart, BarChart } from 'echarts/charts';
import {
  GridComponent,
  TooltipComponent,
  MarkLineComponent,
} from 'echarts/components';
import { SVGRenderer } from 'echarts/renderers';
import katex from 'katex';
import { MathExpression } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';

echarts.use([
  LineChart,
  ScatterChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  MarkLineComponent,
  SVGRenderer,
]);

export type PlotLocale = 'id' | 'en';

export interface EngineeringPlotSeries {
  name: string;
  nameMath?: string;
  data: number[][];
  color?: string;
  dashed?: boolean;
  type?: 'line' | 'scatter' | 'bar';
}

export interface EngineeringPlotProps {
  series: EngineeringPlotSeries[];
  xLabel: string;
  yLabel: string;
  xMath?: string;
  yMath?: string;
  height?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  locale: PlotLocale;
  className?: string;
  xLabelClassName?: string;
  yLabelClassName?: string;
}

/**
 * Theme-adaptive, tree-shaken ECharts SVG plot with KaTeX axis labels and
 * formatted tooltips. Imported via `@tutor/sim-2d/echarts` so Canvas-only apps
 * never bundle ECharts.
 */
export function EngineeringPlot({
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
  className,
  xLabelClassName,
  yLabelClassName,
}: EngineeringPlotProps) {
  const revision = useThemeRevision();
  const ref = useRef<HTMLDivElement>(null);
  const chart = useRef<echarts.EChartsType | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    chart.current = echarts.init(ref.current, undefined, { renderer: 'svg' });
    const resize = new ResizeObserver(() => chart.current?.resize());
    resize.observe(ref.current);
    return () => {
      resize.disconnect();
      chart.current?.dispose();
      chart.current = null;
    };
  }, []);

  useEffect(() => {
    const tickLocale = locale === 'id' ? 'id-ID' : 'en-US';
    const tickNumbers = new Intl.NumberFormat(tickLocale, {
      maximumSignificantDigits: 5,
      useGrouping: false,
    });
    const scientificTicks = new Intl.NumberFormat(tickLocale, {
      notation: 'scientific',
      maximumSignificantDigits: 3,
    });
    const formatTick = (value: number) => {
      const magnitude = Math.abs(value);
      return (magnitude > 0 && (magnitude < 1e-3 || magnitude >= 1e5)
        ? scientificTicks : tickNumbers).format(value);
    };
    chart.current?.setOption(
      {
        animation: false,
        textStyle: {
          fontFamily: getComputedStyle(document.documentElement).getPropertyValue('--font-sans'),
          fontSize: 12,
          color: resolveColor('var(--foreground)'),
        },
        grid: { left: 44, right: 20, top: 34, bottom: 39 },
        tooltip: {
          trigger: 'axis',
          confine: true,
          backgroundColor: resolveColor('var(--popover)'),
          borderColor: resolveColor('var(--input)'),
          textStyle: { color: resolveColor('var(--popover-foreground)') },
          formatter: (entries: unknown) => {
            const rows = (Array.isArray(entries) ? entries : [entries]) as Array<{
              seriesIndex: number;
              value: Array<number | null>;
              axisValue?: number;
            }>;
            const escape = (value: string) =>
              value.replace(
                /[&<>"']/g,
                (char) =>
                  ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;',
                  })[char]!,
              );
            const numbers = new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-US', {
              maximumSignificantDigits: 5,
            });
            const format = (value: number | null | undefined) =>
              typeof value === 'number' && Number.isFinite(value)
                ? numbers.format(value)
                : locale === 'id' ? 'Tak terdefinisi' : 'Undefined';
            const axis = rows[0]?.axisValue ?? rows[0]?.value[0];
            const axisName = xMath
              ? katex.renderToString(xMath, {
                  throwOnError: false,
                  trust: false,
                  strict: false,
                })
              : escape(xLabel);
            const heading = Number.isFinite(axis)
              ? `<div>${axisName}: ${escape(format(axis))}</div>`
              : '';
            return (
              heading +
              rows
                .map((row) => {
                  const item = series[row.seriesIndex];
                  if (!item) return '';
                  const name = item.nameMath
                    ? katex.renderToString(item.nameMath, {
                        throwOnError: false,
                        trust: false,
                        strict: false,
                      })
                    : escape(item.name);
                  const value = format(row.value[1]);
                  return `<div>${name}: ${escape(value)}</div>`;
                })
                .join('')
            );
          },
        },
        xAxis: {
          type: 'value',
          name: '',
          nameLocation: 'middle',
          nameGap: 24,
          min: xMin,
          max: xMax,
          axisLine: { show: true, lineStyle: { color: resolveColor('var(--border)') } },
          axisTick: { show: false },
          splitLine: { lineStyle: { color: resolveColor('var(--border)') } },
          axisLabel: {
            formatter: formatTick,
            color: resolveColor('var(--muted-foreground)'),
            hideOverlap: true,
          },
        },
        yAxis: {
          type: 'value',
          name: '',
          nameGap: 12,
          min: yMin,
          max: yMax,
          splitNumber: 4,
          axisLine: { show: false },
          axisLabel: {
            formatter: formatTick,
            color: resolveColor('var(--muted-foreground)'),
            hideOverlap: true,
          },
          splitLine: { lineStyle: { color: resolveColor('var(--border)') } },
        },
        series: series.map((s, i) => {
          const strokeColor = resolveColor(
            s.color ?? ['var(--primary)', 'var(--muted-foreground)', 'var(--warning)'][i % 3],
          );
          return {
            name: s.name,
            type: s.type ?? 'line',
            data: s.data.map((point) =>
              point.map((value) => (Number.isFinite(value) ? value : null)),
            ),
            showSymbol: s.type === 'scatter',
            symbolSize: 7,
            lineStyle: {
              width: 2,
              color: strokeColor,
              type: s.dashed ? 'dashed' : 'solid',
            },
            itemStyle: { color: strokeColor },
            emphasis: { disabled: true },
          };
        }),
      },
      { notMerge: true },
    );
  }, [series, xLabel, yLabel, xMath, xMin, xMax, yMin, yMax, locale, revision]);

  const baseLabelStyle = {
    position: 'absolute' as const,
    left: 44,
    right: 20,
    pointerEvents: 'none' as const,
    fontSize: 12,
    lineHeight: 1.2,
    color: 'var(--muted-foreground)',
  };

  return (
    <div
      className={className}
      style={{ height, width: '100%', position: 'relative' }}
      role="img"
      aria-label={`${yLabel} / ${xLabel}. ${series.map((s) => s.name).join(', ')}`}
    >
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div
        className={yLabelClassName}
        style={yLabelClassName ? undefined : { ...baseLabelStyle, top: 0 }}
      >
        {yMath ? <MathExpression latex={yMath} /> : yLabel}
      </div>
      <div
        className={xLabelClassName}
        style={
          xLabelClassName
            ? undefined
            : { ...baseLabelStyle, bottom: 1, textAlign: 'center' }
        }
      >
        {xMath ? <MathExpression latex={xMath} /> : xLabel}
      </div>
    </div>
  );
}
