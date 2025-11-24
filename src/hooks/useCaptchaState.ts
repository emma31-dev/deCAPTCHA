import { useState, useCallback } from 'react';
import { VerificationState } from '../types';

export function useCaptchaState(expirationMinutes?: number) {
  const [state, setState] = useState<VerificationState>({
    isVerified: false,
    verifiedAt: null,
    expiresAt: null,
    attemptCount: 0,
    challengeId: generateChallengeId(),
  });

  const markVerified = useCallback(() => {
    const now = new Date();
    const expiresAt = expirationMinutes
      ? new Date(now.getTime() + expirationMinutes * 60000)
      : null;

    setState({
      isVerified: true,
      verifiedAt: now,
      expiresAt,
      attemptCount: state.attemptCount + 1,
      challengeId: state.challengeId,
    });
  }, [expirationMinutes, state.attemptCount, state.challengeId]);

  const incrementAttempt = useCallback(() => {
    setState((prev: VerificationState) => ({
      ...prev,
      attemptCount: prev.attemptCount + 1,
    }));
  }, []);

  const reset = useCallback(() => {
    setState({
      isVerified: false,
      verifiedAt: null,
      expiresAt: null,
      attemptCount: 0,
      challengeId: generateChallengeId(),
    });
  }, []);

  const checkExpiration = useCallback(() => {
    if (state.expiresAt && new Date() > state.expiresAt) {
      reset();
      return true;
    }
    return false;
  }, [state.expiresAt, reset]);

  return {
    state,
    markVerified,
    incrementAttempt,
    reset,
    checkExpiration,
  };
}

function generateChallengeId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}
