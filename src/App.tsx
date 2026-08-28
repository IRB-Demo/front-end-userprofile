import { Counter } from './features/counter/Counter';

export default function App() {
  return (
    <main className="app">
      <header>
        <h1>Front-End User Profile</h1>
        <p>
          React + TypeScript + Vite starter configured per the Devin React
          Front-End Engineering Guide.
        </p>
      </header>
      <Counter label="Interactions" initialCount={0} />
    </main>
  );
}
