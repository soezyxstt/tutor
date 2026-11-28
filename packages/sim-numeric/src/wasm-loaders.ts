export type LoaderStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface OnDemandLoader<T> {
  /** Load once on demand and cache the resolved module; retries after failure. */
  load(): Promise<T>;
  /** Return the already-loaded instance synchronously, or `null` if not loaded. */
  get(): T | null;
  /** Current lifecycle state for rendering explicit "Muat Lab" loading UI. */
  status(): LoaderStatus;
  /** Clear cached instance/error state (useful in tests or explicit reset). */
  reset(): void;
}

/**
 * Create a singleton on-demand loader for heavy WASM or domain engines
 * (e.g. CoolProp WASM ~9.2 MB, EEcircuit-engine SPICE, Pyodide) so they are
 * never downloaded on initial page load and can be triggered behind a dynamic
 * import or explicit user action.
 */
export function createOnDemandLoader<T>(
  factory: () => Promise<T>,
): OnDemandLoader<T> {
  let state: LoaderStatus = 'idle';
  let value: T | null = null;
  let pending: Promise<T> | null = null;
  let generation = 0;

  return {
    async load(): Promise<T> {
      if (value !== null) return value;
      if (pending) return pending;
      const activeGeneration = generation;
      state = 'loading';
      pending = factory()
        .then((resolved) => {
          if (activeGeneration === generation) {
            value = resolved;
            state = 'ready';
            pending = null;
          }
          return resolved;
        })
        .catch((error) => {
          if (activeGeneration === generation) {
            state = 'error';
            pending = null;
          }
          throw error;
        });
      return pending;
    },
    get() {
      return value;
    },
    status() {
      return state;
    },
    reset() {
      generation += 1;
      state = 'idle';
      value = null;
      pending = null;
    },
  };
}

/**
 * Adapter contract for thermophysical property libraries such as CoolProp WASM.
 * Matches CoolProp's `PropsSI(output, name1, prop1, name2, prop2, fluid)` signature.
 */
export interface ThermophysicalPropertyProvider {
  propsSI(
    output: string,
    name1: string,
    prop1: number,
    name2: string,
    prop2: number,
    fluid: string,
  ): number;
}

/**
 * Adapter contract for browser SPICE circuit simulators such as EEcircuit-engine.
 */
export interface SpiceSimulationResult {
  variables: string[];
  data: Float64Array[];
}

export interface SpiceCircuitSolver {
  simulate(netlist: string): Promise<SpiceSimulationResult>;
}
