import { useState } from 'react';

export interface CounterProps {
  label: string;
  initialCount?: number;
  step?: number;
}

export function Counter({ label, initialCount = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initialCount);

  return (
    <section className="counter" aria-labelledby="counter-heading">
      <h2 id="counter-heading">{label}</h2>
      <p aria-live="polite">
        Current value: <output>{count}</output>
      </p>
      <div className="counter-actions">
        <button type="button" onClick={() => setCount((value) => value - step)}>
          Decrement
        </button>
        <button type="button" onClick={() => setCount((value) => value + step)}>
          Increment
        </button>
        <button type="button" onClick={() => setCount(initialCount)}>
          Reset
        </button>
      </div>
    </section>
  );
}
