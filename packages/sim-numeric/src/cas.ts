import { createOnDemandLoader, type OnDemandLoader } from './wasm-loaders';

/**
 * Minimal structural contract compatible with `@cortex-js/compute-engine`'s
 * `ComputeEngine` instance so course apps can opt in to symbolic LaTeX
 * equivalence checking without bundling a CAS engine into `@tutor/core`.
 */
export interface SymbolicExpressionLike {
  isEqual(other: SymbolicExpressionLike): boolean | undefined;
  simplify(): SymbolicExpressionLike;
}

export interface ComputeEngineLike {
  parse(latex: string): SymbolicExpressionLike;
}

export interface LatexEquivalenceResult {
  equivalent: boolean;
  reason?: 'matched' | 'not-equal' | 'undecidable' | 'parse-error';
}

export interface SymbolicEquivalenceChecker {
  loader: OnDemandLoader<ComputeEngineLike>;
  isLatexEquivalent(
    studentLatex: string,
    expectedLatex: string,
  ): Promise<LatexEquivalenceResult>;
}

/**
 * Build a lazy LaTeX equivalence checker around a dynamically imported CAS
 * engine (e.g. `() => import('@cortex-js/compute-engine').then(m => new m.ComputeEngine())`).
 */
export function createLatexEquivalenceChecker(
  engineFactory: () => Promise<ComputeEngineLike>,
): SymbolicEquivalenceChecker {
  const loader = createOnDemandLoader(engineFactory);

  return {
    loader,
    async isLatexEquivalent(
      studentLatex: string,
      expectedLatex: string,
    ): Promise<LatexEquivalenceResult> {
      const lhsText = studentLatex.trim();
      const rhsText = expectedLatex.trim();
      if (!lhsText || !rhsText) {
        return { equivalent: false, reason: 'parse-error' };
      }
      if (lhsText === rhsText) {
        return { equivalent: true, reason: 'matched' };
      }
      try {
        const engine = await loader.load();
        const lhs = engine.parse(lhsText).simplify();
        const rhs = engine.parse(rhsText).simplify();
        const equal = lhs.isEqual(rhs);
        if (equal === true) return { equivalent: true, reason: 'matched' };
        if (equal === false) return { equivalent: false, reason: 'not-equal' };
        return { equivalent: false, reason: 'undecidable' };
      } catch {
        return { equivalent: false, reason: 'parse-error' };
      }
    },
  };
}
