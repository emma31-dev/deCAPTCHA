import { useState, useEffect, useMemo } from 'react';
import { AdvancedCaptchaProps, ChallengeConfig } from '../../types';
import { getTheme } from '../../utils/theme';
import {
  generateDragDropChallenge,
  generateShuffleChallenge,
  generateMathChallenge,
} from '../../utils/challengeGenerator';
import { verifyChallenge } from '../../utils/verification';
import { DragDropChallenge } from './challenges/DragDropChallenge';
import { ShuffleChallenge } from './challenges/ShuffleChallenge';
import { MathChallenge } from './challenges/MathChallenge';

export function AdvancedCaptcha({
  onVerify,
  difficulty = 'medium',
  challengeType = 'math',
  theme: themeMode = 'auto',
  disabled = false,
  className,
  expirationMinutes,
  onExpire,
  allowRetry = true,
  maxAttempts,
}: AdvancedCaptchaProps) {
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);
  const [challenge, setChallenge] = useState<ChallengeConfig | null>(null);
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');
  const [attemptCount, setAttemptCount] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);

  useEffect(() => {
    generateNewChallenge();
  }, [difficulty, challengeType]);

  useEffect(() => {
    if (expirationMinutes && status !== 'success') {
      setTimeRemaining(expirationMinutes * 60);
      
      const interval = setInterval(() => {
        setTimeRemaining((prev: number | null) => {
          if (prev === null || prev <= 1) {
            clearInterval(interval);
            if (onExpire) onExpire();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [expirationMinutes, status, onExpire]);

  const generateNewChallenge = () => {
    let newChallenge: ChallengeConfig;
    
    switch (challengeType) {
      case 'drag-drop':
        newChallenge = generateDragDropChallenge(difficulty);
        break;
      case 'shuffle':
        newChallenge = generateShuffleChallenge(difficulty);
        break;
      case 'math':
      default:
        newChallenge = generateMathChallenge(difficulty);
        break;
    }
    
    setChallenge(newChallenge);
    setStatus('idle');
  };

  const handleComplete = (userInput: any) => {
    if (disabled || !challenge) return;
    
    if (maxAttempts && attemptCount >= maxAttempts) {
      setStatus('error');
      return;
    }
    
    setStatus('verifying');
    setAttemptCount((prev: number) => prev + 1);
    
    setTimeout(() => {
      const isCorrect = verifyChallenge(challenge, userInput);
      
      if (isCorrect) {
        setStatus('success');
        onVerify(true);
      } else {
        setStatus('error');
        setTimeout(() => {
          if (allowRetry && (!maxAttempts || attemptCount + 1 < maxAttempts)) {
            generateNewChallenge();
          }
          onVerify(false);
        }, 1500);
      }
    }, 500);
  };

  if (!challenge) {
    return <div>Loading...</div>;
  }

  const isExpired = timeRemaining === 0;
  const isMaxAttemptsReached = maxAttempts && attemptCount >= maxAttempts;

  return (
    <div
      className={className}
      style={{
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius,
        boxShadow: theme.shadows.md,
        maxWidth: '400px',
        margin: '0 auto',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: theme.spacing.md,
          backgroundColor: theme.colors.surface,
          borderBottom: `1px solid ${theme.colors.border}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h3 style={{ margin: 0, color: theme.colors.text, fontSize: '1.125rem' }}>
          Verify you're human
        </h3>
        {timeRemaining !== null && timeRemaining > 0 && (
          <span style={{ color: theme.colors.textSecondary, fontSize: '0.875rem' }}>
            {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div
          style={{
            padding: theme.spacing.md,
            backgroundColor: theme.colors.success,
            color: '#fff',
            textAlign: 'center',
          }}
        >
          ✓ Verification successful!
        </div>
      )}

      {status === 'error' && (
        <div
          style={{
            padding: theme.spacing.md,
            backgroundColor: theme.colors.error,
            color: '#fff',
            textAlign: 'center',
          }}
        >
          {isMaxAttemptsReached
            ? '✗ Maximum attempts reached'
            : '✗ Incorrect. Try again.'}
        </div>
      )}

      {isExpired && (
        <div
          style={{
            padding: theme.spacing.md,
            backgroundColor: theme.colors.error,
            color: '#fff',
            textAlign: 'center',
          }}
        >
          ⏱ Challenge expired
        </div>
      )}

      {status !== 'success' && !isExpired && !isMaxAttemptsReached && (
        <>
          {challengeType === 'drag-drop' && (
            <DragDropChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
          {challengeType === 'shuffle' && (
            <ShuffleChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
          {challengeType === 'math' && (
            <MathChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
        </>
      )}

      {maxAttempts && (
        <div
          style={{
            padding: theme.spacing.sm,
            textAlign: 'center',
            color: theme.colors.textSecondary,
            fontSize: '0.75rem',
            borderTop: `1px solid ${theme.colors.border}`,
          }}
        >
          Attempts: {attemptCount} / {maxAttempts}
        </div>
      )}
    </div>
  );
}
