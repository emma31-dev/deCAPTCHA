import { useState } from 'react';
import { ChallengeConfig } from '../../../types';

interface DragDropChallengeProps {
  config: ChallengeConfig;
  onComplete: (userInput: any) => void;
  disabled?: boolean;
  theme: any;
}

export function DragDropChallenge({ config, onComplete, disabled, theme }: DragDropChallengeProps) {
  const { items, categories, instruction } = config.data;
  const [categorized, setCategorized] = useState<Record<string, string[]>>(
    Object.fromEntries(categories.map((cat: string) => [cat, []]))
  );
  const [remaining, setRemaining] = useState<string[]>(items);

  const handleItemClick = (item: string, fromCategory?: string) => {
    if (disabled) return;
    
    if (fromCategory) {
      // Remove from category
      setCategorized((prev: Record<string, string[]>) => ({
        ...prev,
        [fromCategory]: prev[fromCategory].filter((i: string) => i !== item),
      }));
      setRemaining((prev: string[]) => [...prev, item]);
    } else {
      // Add to first available category (simplified for click-based interaction)
      const targetCategory = categories[0];
      setRemaining((prev: string[]) => prev.filter((i: string) => i !== item));
      setCategorized((prev: Record<string, string[]>) => ({
        ...prev,
        [targetCategory]: [...prev[targetCategory], item],
      }));
    }
  };

  const handleSubmit = () => {
    if (disabled || remaining.length > 0) return;
    onComplete(categorized);
  };

  return (
    <div style={{ padding: theme.spacing.md }}>
      <p style={{ color: theme.colors.text, marginBottom: theme.spacing.md }}>
        {instruction}
      </p>
      
      {remaining.length > 0 && (
        <div style={{ marginBottom: theme.spacing.md }}>
          <p style={{ color: theme.colors.textSecondary, fontSize: '0.875rem', marginBottom: theme.spacing.sm }}>
            Items to categorize:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.sm }}>
            {remaining.map((item: string) => (
              <div
                key={item}
                onClick={() => handleItemClick(item)}
                style={{
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  fontSize: '0.875rem',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: theme.spacing.md, marginBottom: theme.spacing.md }}>
        {categories.map((category: string) => (
          <div
            key={category}
            style={{
              flex: 1,
              padding: theme.spacing.sm,
              backgroundColor: theme.colors.surface,
              border: `2px dashed ${theme.colors.border}`,
              borderRadius: theme.borderRadius,
              minHeight: '120px',
            }}
          >
            <p style={{ color: theme.colors.text, fontWeight: 500, marginBottom: theme.spacing.sm, textTransform: 'capitalize' }}>
              {category}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.xs }}>
              {categorized[category].map((item: string) => (
                <div
                  key={item}
                  onClick={() => handleItemClick(item, category)}
                  style={{
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    backgroundColor: theme.colors.primary,
                    color: '#fff',
                    borderRadius: theme.borderRadius,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={disabled || remaining.length > 0}
        style={{
          width: '100%',
          padding: `${theme.spacing.sm} ${theme.spacing.md}`,
          backgroundColor: theme.colors.primary,
          color: '#fff',
          border: 'none',
          borderRadius: theme.borderRadius,
          cursor: disabled || remaining.length > 0 ? 'not-allowed' : 'pointer',
          opacity: disabled || remaining.length > 0 ? 0.5 : 1,
          fontSize: '1rem',
          fontWeight: 500,
        }}
      >
        Verify
      </button>
      
      <p style={{ color: theme.colors.textSecondary, fontSize: '0.75rem', marginTop: theme.spacing.sm, textAlign: 'center' }}>
        Click items to add them to the first category, click again to remove
      </p>
    </div>
  );
}
