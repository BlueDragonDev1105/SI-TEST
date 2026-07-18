import { useEffect, useRef } from 'react';
export function useFocusOnStepChange(step: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [step]);
  return ref;
}
