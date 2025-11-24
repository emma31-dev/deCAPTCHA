import { useState } from 'react';
import { ChallengeConfig } from '../../../types';

interface ImageChallengeProps {
  config: ChallengeConfig;
  onComplete: (userInput: any) => void;
  disabled?: boolean;
  theme: any;
}

export function ImageChallenge({ config, onComplete, disabled, theme }: ImageChallengeProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const { grid, gridSize, instruction } = config.data;

  const handleClick = (index: number) => {
    if (disabled) return;
    
    setSelected(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      }
      return [...prev, index];
    });
  };

  const handleSubmit = () => {
    if (disabled) return;
    onComplete(selected);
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
        {grid.map((item: string, index: number) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            style={{
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: selected.includes(index)
                ? theme.colors.primary
                : theme.colors.surface,
              border: `2px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius,
              cursor: disabled ? 'not-allowed' : 'pointer',
              color: selected.includes(index) ? '#fff' : theme.colors.text,
              fontSize: '0.875rem',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={disabled || selected.length === 0}
        style={{
          width: '100%',
          padding: `${theme.spacing.sm} ${theme.spacing.md}`,
          backgroundColor: theme.colors.primary,
          color: '#fff',
          border: 'none',
          borderRadius: theme.borderRadius,
          cursor: disabled || selected.length === 0 ? 'not-allowed' : 'pointer',
          opacity: disabled || selected.length === 0 ? 0.5 : 1,
          fontSize: '1rem',
          fontWeight: 500,
        }}
      >
        Verify
      </button>
    </div>
  );
}
