import { useState } from 'react';
import { ChallengeConfig } from '../../../types';

interface ShuffleChallengeProps {
  config: ChallengeConfig;
  onComplete: (userInput: any) => void;
  disabled?: boolean;
  theme: any;
}

export function ShuffleChallenge({ config, onComplete, disabled, theme }: ShuffleChallengeProps) {
  const { pieces, gridSize, instruction } = config.data;
  const [current, setCurrent] = useState<number[]>(pieces);
  const [selected, setSelected] = useState<number | null>(null);

  const handleClick = (index: number) => {
    if (disabled) return;
    
    if (selected === null) {
      setSelected(index);
    } else {
      const newCurrent = [...current];
      [newCurrent[selected], newCurrent[index]] = [newCurrent[index], newCurrent[selected]];
      setCurrent(newCurrent);
      setSelected(null);
    }
  };

  const handleSubmit = () => {
    if (disabled) return;
    onComplete(current);
  };

  return (
    <div style={{ padding: theme.spacing.md }}>
      <p style={{ color: theme.colors.text, marginBottom: theme.spacing.md }}>
        {instruction}
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gap: theme.spacing.sm,
          marginBottom: theme.spacing.md,
        }}
      >
        {current.map((piece, index) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            style={{
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: selected === index
                ? theme.colors.secondary
                : theme.colors.surface,
              border: `2px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius,
              cursor: disabled ? 'not-allowed' : 'pointer',
              color: selected === index ? '#fff' : theme.colors.text,
              fontSize: '1.5rem',
              fontWeight: 'bold',
              transition: 'all 0.2s',
            }}
          >
            {piece}
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={disabled}
        style={{
          width: '100%',
          padding: `${theme.spacing.sm} ${theme.spacing.md}`,
          backgroundColor: theme.colors.primary,
          color: '#fff',
          border: 'none',
          borderRadius: theme.borderRadius,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          fontSize: '1rem',
          fontWeight: 500,
        }}
      >
        Verify
      </button>
      <p style={{ color: theme.colors.textSecondary, fontSize: '0.75rem', marginTop: theme.spacing.sm, textAlign: 'center' }}>
        Click two pieces to swap them
      </p>
    </div>
  );
}
