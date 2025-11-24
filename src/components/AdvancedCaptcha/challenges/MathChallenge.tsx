import { useState } from 'react';
import { ChallengeConfig } from '../../../types';

interface MathChallengeProps {
  config: ChallengeConfig;
  onComplete: (userInput: any) => void;
  disabled?: boolean;
  theme: any;
}

export function MathChallenge({ config, onComplete, disabled, theme }: MathChallengeProps) {
  const [input, setInput] = useState('');
  const { equation } = config.data;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || !input.trim()) return;
    onComplete(parseFloat(input));
  };

  return (
    <div style={{ padding: theme.spacing.md }}>
      <p style={{ color: theme.colors.text, marginBottom: theme.spacing.sm }}>
        Solve this equation:
      </p>
      <div
        style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: theme.colors.text,
          textAlign: 'center',
          padding: theme.spacing.lg,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius,
          marginBottom: theme.spacing.md,
        }}
      >
        {equation} = ?
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          placeholder="Enter answer..."
          style={{
            width: '100%',
            padding: theme.spacing.sm,
            marginBottom: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            color: theme.colors.text,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius,
            fontSize: '1rem',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          style={{
            width: '100%',
            padding: `${theme.spacing.sm} ${theme.spacing.md}`,
            backgroundColor: theme.colors.primary,
            color: '#fff',
            border: 'none',
            borderRadius: theme.borderRadius,
            cursor: disabled || !input.trim() ? 'not-allowed' : 'pointer',
            opacity: disabled || !input.trim() ? 0.5 : 1,
            fontSize: '1rem',
            fontWeight: 500,
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
