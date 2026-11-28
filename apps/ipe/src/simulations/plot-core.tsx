import {
  EngineeringPlot,
  type EngineeringPlotProps,
  type EngineeringPlotSeries,
} from '@tutor/sim-2d/echarts';
import type { Locale } from './types';

export type Series = EngineeringPlotSeries;

export function Plot(
  props: Omit<
    EngineeringPlotProps,
    'locale' | 'className' | 'xLabelClassName' | 'yLabelClassName'
  > & { locale: Locale },
) {
  return (
    <EngineeringPlot
      {...props}
      className="ipe-plot"
      xLabelClassName="ipe-plot-x-label"
      yLabelClassName="ipe-plot-y-label"
    />
  );
}
