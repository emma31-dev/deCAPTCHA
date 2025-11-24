import { useContext, useCallback } from 'react';
import { DeCAPTCHAContext } from '../providers/DecapProvider';
import { UseDeCAPTCHAReturn, Difficulty } from '../types';

export function useDeCAPTCHA(): UseDeCAPTCHAReturn {
  const context = useContext(DeCAPTCHAContext);

  if (!context) {
    throw new Error('useDeCAPTCHA must be used within DeCAPTCHAProvider');
  }

  const {
    isVerified,
    verify: contextVerify,
    reset: contextReset,
    showCaptcha: contextShow,
    hideCaptcha: contextHide,
    setDifficulty: contextSetDifficulty,
  } = context;

  const verify = useCallback(async (): Promise<boolean> => {
    return contextVerify();
  }, [contextVerify]);

  const reset = useCallback(() => {
    contextReset();
  }, [contextReset]);

  const showCaptcha = useCallback(() => {
    contextShow();
  }, [contextShow]);

  const hideCaptcha = useCallback(() => {
    contextHide();
  }, [contextHide]);

  const setDifficulty = useCallback((level: Difficulty) => {
    contextSetDifficulty(level);
  }, [contextSetDifficulty]);

  return {
    isVerified,
    verify,
    reset,
    showCaptcha,
    hideCaptcha,
    setDifficulty,
  };
}
