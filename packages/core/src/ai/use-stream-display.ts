import { useEffect, useRef, useState } from 'react';

/** Limit visual work during a stream without delaying the SDK's message state.
 * Tool continuations must always see every result. Completion, cancellation,
 * and reset show the current value immediately and discard a pending frame. */
export function useStreamDisplay<T>(value: T, streaming: boolean): T {
  const latest = useRef(value);
  latest.current = value;
  const [display, setDisplay] = useState(() => value);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!streaming) {
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = null;
      setDisplay(() => value);
    } else if (timer.current === null) {
      timer.current = setTimeout(() => {
        timer.current = null;
        setDisplay(() => latest.current);
      }, 100);
    }
  }, [value, streaming]);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  return streaming ? display : value;
}
