import { MathExpression } from '../../content/math-expression';
import type { ReactNode } from 'react';

// Preserve authored Markdown math, code, and links. Only recover recognizable
// legacy notation such as m_B, v_A or s^2. Never touch executable expressions.
const legacyNotation = /(?<![\p{L}\p{N}_:/.-])([a-zA-Z])(?:_([a-zA-Z0-9]{1,6})|\^([+-]?\d{1,3}))(?![\p{L}\p{N}_/^-]|\.[a-zA-Z])/gu;
const protectedMarkdown = /(\x60{3}[\s\S]*?\x60{3}|~~~[\s\S]*?~~~|\x60[^\x60\n]*?\x60|\$\$[\s\S]*?\$\$|(?<!\\)\$[^\n$]+?(?<!\\)\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|https?:\/\/[^\s<>]+|\[[^\]\n]*\]\([^\n)]*\))/g;
const inlineMath = /(\$\$[^$]+\$\$|(?<!\\)\$[^$\n]+(?<!\\)\$|\\\([^\n]+?\\\)|\\\[[^\n]+?\\\])/g;

export function simulationMathMarkdown(text: string) {
  return text.split(protectedMarkdown).map((piece, index) => index % 2 ? piece : piece.replace(
    legacyNotation,
    (_match, base: string, sub?: string, exponent?: string) => '$' + base + (sub ? '_{' + sub + '}' : '^{' + exponent + '}') + '$',
  )).join('');
}

/** Compact inline companion to MathMarkdown for controls and legends. */
export function SimulationLabel({ text }: { text: string }) {
  const pieces = simulationMathMarkdown(text).split(inlineMath);
  return pieces.map((piece, index): ReactNode => index % 2 ? <MathExpression key={index} latex={piece} /> : piece);
}
