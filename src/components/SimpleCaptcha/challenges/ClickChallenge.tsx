import { useState } from 'react';
import { ChallengeConfig } from '../../../types';

interface ClickChallengeProps {
  config: ChallengeConfig;
  onComplete: (userInput: any) => void;
  disabled?: boolean;
  theme: any;
}

export function ClickChallenge({ config, onComplete, disabled, theme }: ClickChallengeProps) {
  const [clicked, setClicked] = useState<number | null>(null);
  const { elements, instruction } = config.data;

  const handleClick = (index: number) => {
    if (disabled) return;
    setClicked(index);
    setTimeout(() => {
      onComplete(index);
    }, 300);
  };

  return (
    <div style={{ padding: theme.spacing.md }}>
      <p style={{ color: theme.colors.text, marginBottom: theme.spacing.md }}>
        {instruction}
      </p>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '300px',
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius,
          border: `1px solid ${theme.colors.border}`,
        }}
      >
        {elements.map((el: { shape: string; color: string; x: number; y: number }, index: number) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            style={{
              position: 'absolute',
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: '40px',
              height: '40px',
              backgroundColor: el.color,
              cursor: disabled ? 'not-allowed' : 'pointer',
              opacity: clicked === index ? 0.5 : 1,
              transition: 'opacity 0.2s',
              ...(el.shape === 'circle' && { borderRadius: '50%' }),
              ...(el.shape === 'triangle' && {
                width: 0,
                height: 0,
                backgroundColor: 'transparent',
                borderLeft: '20px solid transparent',
                borderRight: '20px solid transparent',
                borderBottom: `40px solid ${el.color}`,
              }),
            }}
          />
        ))}
      </div>
    </div>
  );
}
