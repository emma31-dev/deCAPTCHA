import { createContext, useState, useCallback, useMemo } from 'react';
import { DeCAPTCHAProviderProps, Difficulty, Theme, ThemeMode } from '../types';
import { getTheme } from '../utils/theme';
import { useWeb3Integration } from '../hooks/useWeb3Integration';

interface DeCAPTCHAContextValue {
  theme: Theme;
  difficulty: Difficulty;
  isVerified: boolean;
  isCaptchaVisible: boolean;
  verify: () => Promise<boolean>;
  reset: () => void;
  showCaptcha: () => void;
  hideCaptcha: () => void;
  setDifficulty: (level: Difficulty) => void;
  web3State: ReturnType<typeof useWeb3Integration>;
}

export const DeCAPTCHAContext = createContext<DeCAPTCHAContextValue | null>(null);

export function DeCAPTCHAProvider({ children, config }: DeCAPTCHAProviderProps) {
  const themeMode: ThemeMode = config?.theme || 'auto';
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);
  
  const [difficulty, setDifficulty] = useState<Difficulty>(
    config?.defaultDifficulty || 'medium'
  );
  const [isVerified, setIsVerified] = useState(false);
  const [isCaptchaVisible, setIsCaptchaVisible] = useState(false);
  
  const web3State = useWeb3Integration(config?.web3?.signer);

  const verify = useCallback(async (): Promise<boolean> => {
    return new Promise((resolve) => {
      setIsCaptchaVisible(true);
      
      const checkVerification = setInterval(() => {
        if (isVerified) {
          clearInterval(checkVerification);
          setIsCaptchaVisible(false);
          resolve(true);
        }
      }, 100);
      
      setTimeout(() => {
        clearInterval(checkVerification);
        if (!isVerified) {
          setIsCaptchaVisible(false);
          resolve(false);
        }
      }, 60000);
    });
  }, [isVerified]);

  const reset = useCallback(() => {
    setIsVerified(false);
    setIsCaptchaVisible(false);
  }, []);

  const showCaptcha = useCallback(() => {
    setIsCaptchaVisible(true);
  }, []);

  const hideCaptcha = useCallback(() => {
    setIsCaptchaVisible(false);
  }, []);

  const contextValue: DeCAPTCHAContextValue = {
    theme,
    difficulty,
    isVerified,
    isCaptchaVisible,
    verify,
    reset,
    showCaptcha,
    hideCaptcha,
    setDifficulty,
    web3State,
  };

  return (
    <DeCAPTCHAContext.Provider value={contextValue}>
      {children}
    </DeCAPTCHAContext.Provider>
  );
}
