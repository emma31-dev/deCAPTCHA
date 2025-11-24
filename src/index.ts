// Components
export { SimpleCaptcha } from './components/SimpleCaptcha/SimpleCaptcha';
export { AdvancedCaptcha } from './components/AdvancedCaptcha/AdvancedCaptcha';

// Provider
export { DeCAPTCHAProvider } from './providers/DecapProvider';

// Hooks
export { useDeCAPTCHA } from './hooks/useDecap';
export { useCaptchaState } from './hooks/useCaptchaState';
export { useWeb3Integration } from './hooks/useWeb3Integration';

// Adapters
export { EthersAdapter } from './adapters/EthersAdapter';
export { createWagmiAdapter, withCaptchaProtection } from './adapters/WagmiAdapter';

// Utils
export { getTheme, lightTheme, darkTheme } from './utils/theme';
export {
  generateImageChallenge,
  generateClickChallenge,
  generateInputChallenge,
  generateMathChallenge,
  generateDragDropChallenge,
  generateShuffleChallenge,
} from './utils/challengeGenerator';
export { verifyChallenge, isVerificationExpired, shouldAllowRetry } from './utils/verification';

// Types
export type {
  ChallengeType,
  Difficulty,
  ThemeMode,
  VerificationState,
  ChallengeConfig,
  ChallengeData,
  Web3State,
  SIWESession,
  DIDCredential,
  Theme,
  SimpleCaptchaProps,
  AdvancedCaptchaProps,
  DeCAPTCHAProviderProps,
  UseDeCAPTCHAReturn,
} from './types';

export { DeCAPTCHAError, DeCAPTCHAErrorCode } from './types';
