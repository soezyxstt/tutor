import { createContext, useContext, type SVGProps } from 'react';
import { MathExpression, MathMarkdown, SvgMathLabel } from '@tutor/core';
import { num } from '../lib/i18n';
import type { Locale } from './types';

export function Formula({ children }: { children: string }) { return <MathMarkdown className="ipe-formula" content={`$$\n${children}\n$$`} />; }
export function RichText({ children }: { children: string }) { return <MathMarkdown content={children} />; }

/** Keep the source's locale formatting without TeX's spacing after commas. */
export function texNum(value: number, locale: Locale, digits = 3) {
  return num(value, locale, digits).replaceAll(',', '{,}').replaceAll('∞', String.raw`\infty`);
}

export const SvgMathBounds = createContext({ left: 0, right: 500 });

/** Adapt the existing SVG baseline coordinates to the shared math label. */
export function SvgMath({ children, x = 0, y = 0, textAnchor, fontSize, fill, style, className, originX = 0 }: Omit<SVGProps<SVGTextElement>, 'children'> & { children: string; originX?: number }) {
  const bounds = useContext(SvgMathBounds);
  const size = Number.parseFloat(String(style?.fontSize ?? fontSize ?? 17));
  const anchor = textAnchor === 'middle' || textAnchor === 'end' ? textAnchor : 'start';
  const plain = children.replace(/\\(?:mathrm|text|operatorname)\{([^}]*)\}/g, '$1')
    .replace(/\\(?:dot|ddot|vec|bar|hat)\b/g, '').replace(/\\[A-Za-z]+/g, 'x').replace(/[{}_^]|\\[,;!]/g, '');
  const width = Math.min(Math.max(size * 2, plain.length * size * 0.65 + size), bounds.right - bounds.left);
  const shift = anchor === 'middle' ? width / 2 : anchor === 'end' ? width : 0;
  const left = Math.max(bounds.left - originX, Math.min(bounds.right - originX - width, Number(x) - shift));
  return <SvgMathLabel latex={children} x={left + shift} y={Number(y) - size * 0.32}
    anchor={anchor} fontSize={size} width={width} height={size * 2.4}
    color={String(style?.fill ?? fill ?? 'var(--foreground)')} className={className} />;
}

/** Labels mix short prose with explicitly authored $...$ math. */
export function InlineMathText({ children }: { children: string }) {
  return <>{children.split(/(\$[^$]+\$)/g).map((part, index) => part.startsWith('$') && part.endsWith('$')
    ? <MathExpression key={index} latex={part.slice(1, -1)} /> : part)}</>;
}

export const unitLatex: Record<string, string> = {
  '°': String.raw`{}^{\circ}`, '°C': String.raw`{}^{\circ}\mathrm{C}`,
  'Ω': String.raw`\Omega`, 'kΩ': String.raw`\mathrm{k}\Omega`,
  'Ω/°C': String.raw`\Omega/{}^{\circ}\mathrm{C}`,
  'm/s': String.raw`\mathrm{m\,s^{-1}}`, 'm/s²': String.raw`\mathrm{m\,s^{-2}}`,
  'm³/s': String.raw`\mathrm{m^3\,s^{-1}}`, 'kg/s': String.raw`\mathrm{kg\,s^{-1}}`,
  'mV/g': String.raw`\mathrm{mV}/g`, 'με': String.raw`\mu\varepsilon`,
  'μV': String.raw`\mu\mathrm{V}`, 'µV': String.raw`\mu\mathrm{V}`,
  'Ω/Pa': String.raw`\frac{\Omega}{\mathrm{Pa}}`, 'mV/Ω': String.raw`\frac{\mathrm{mV}}{\Omega}`,
  'mV/mV': String.raw`\frac{\mathrm{mV}}{\mathrm{mV}}`, 'Pa/mV': String.raw`\frac{\mathrm{Pa}}{\mathrm{mV}}`,
  'V/N': String.raw`\mathrm{V\,N^{-1}}`, '%': String.raw`\%`, '% f.s.d.': String.raw`\%\;\mathrm{f.s.d.}`,
};
export function texUnit(unit: string) {
  return unitLatex[unit] ?? String.raw`\mathrm{${unit.replace(/[{}\\]/g, '')}}`;
}
