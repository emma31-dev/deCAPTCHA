import { useState, useEffect, useMemo } from 'react';
import { SimpleCaptchaProps, ChallengeConfig } from '../../types';
import { getTheme } from '../../utils/theme';
import {
  generateImageChallenge,
  generateClickChallenge,
  generateInputChallenge,
} from '../../utils/challengeGenerator';
import { verifyChallenge } from '../../utils/verification';
import { ImageChallenge } from './challenges/ImageChallenge';
import { ClickChallenge } from './challenges/ClickChallenge';
import { InputChallenge } from './challenges/InputChallenge';

export function SimpleCaptcha({
  onVerify,
  difficulty = 'medium',
  challengeType = 'image',
  theme: themeMode = 'auto',
  disabled = false,
  className,
}: SimpleCaptchaProps) {
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);
  const [challenge, setChallenge] = useState<ChallengeConfig | null>(null);
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');

  useEffect(() => {
    generateNewChallenge();
  }, [difficulty, challengeType]);

  const generateNewChallenge = () => {
    let newChallenge: ChallengeConfig;
    
    switch (challengeType) {
      case 'click':
        newChallenge = generateClickChallenge(difficulty);
        break;
      case 'input':
        newChallenge = generateInputChallenge(difficulty);
        break;
      case 'image':
      default:
        newChallenge = generateImageChallenge(difficulty);
        break;
    }
    
    setChallenge(newChallenge);
    setStatus('idle');
  };

  const handleComplete = (userInput: any) => {
    if (disabled || !challenge) return;
    
    setStatus('verifying');
    
    setTimeout(() => {
      const isCorrect = verifyChallenge(challenge, userInput);
      
      if (isCorrect) {
        setStatus('success');
        onVerify(true);
      } else {
        setStatus('error');
        setTimeout(() => {
          generateNewChallenge();
          onVerify(false);
        }, 1500);
      }
    }, 500);
  };

  if (!challenge) {
    return <div>Loading...</div>;
  }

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
        }}
      >
        <h3 style={{ margin: 0, color: theme.colors.text, fontSize: '1.125rem' }}>
          Verify you're human
        </h3>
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
          ✗ Incorrect. Try again.
        </div>
      )}

      {status !== 'success' && (
        <>
          {challengeType === 'image' && (
            <ImageChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
          {challengeType === 'click' && (
            <ClickChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
          {challengeType === 'input' && (
            <InputChallenge
              config={challenge}
              onComplete={handleComplete}
              disabled={disabled || status === 'verifying'}
              theme={theme}
            />
          )}
        </>
      )}
    </div>
  );
}
