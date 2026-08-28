const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export interface KeypadProps {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
}

export function Keypad({ onDigit, onBackspace }: KeypadProps) {
  return (
    <div className="keypad" role="group" aria-label="Numeric keypad">
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          className="keypad-key"
          onClick={() => onDigit(key)}
        >
          {key}
        </button>
      ))}
      <span className="keypad-spacer" aria-hidden="true" />
      <button type="button" className="keypad-key" onClick={() => onDigit('0')}>
        0
      </button>
      <button
        type="button"
        className="keypad-key keypad-backspace"
        onClick={onBackspace}
      >
        <span aria-hidden="true">&#9003;</span>
        <span className="visually-hidden">Backspace</span>
      </button>
    </div>
  );
}
