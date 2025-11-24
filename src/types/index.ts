// Core Types
export type ChallengeType = 
  | 'image' 
  | 'click' 
  | 'input' 
  | 'drag-drop' 
  | 'shuffle' 
  | 'math';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type ThemeMode = 'light' | 'dark' | 'auto';

// Verification State
export interface VerificationState {
  isVerified: boolean;
  verifiedAt: Date | null;
  expiresAt: Date | null;
  attemptCount: number;
  challengeId: string;
}

// Challenge Configuration
export interface ChallengeConfig {
  type: ChallengeType;
  difficulty: Difficulty;
  data: ChallengeData;
  solution: string | number | object;
}

export interface ChallengeData {
  [key: string]: any;
}

// Web3 Integration
export interface Web3State {
  signer: any | null;
  address: string | null;
  isConnected: boolean;
  siweSession: SIWESession | null;
  didCredential: DIDCredential | null;
}

export interface SIWESession {
  message: string;
  signature: string;
  address: string;
  expiresAt: Date;
}

export interface DIDCredential {
  did: string;
  proof: string;
  issuedAt: Date;
}

// Theme
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    error: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: string;
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
}

// Error Handling
export enum DeCAPTCHAErrorCode {
  VERIFICATION_FAILED = 'VERIFICATION_FAILED',
  EXPIRED = 'EXPIRED',
  MAX_ATTEMPTS_REACHED = 'MAX_ATTEMPTS_REACHED',
  WEB3_NOT_CONNECTED = 'WEB3_NOT_CONNECTED',
  SIGNER_UNAVAILABLE = 'SIGNER_UNAVAILABLE',
  INVALID_CONFIGURATION = 'INVALID_CONFIGURATION',
}

export class DeCAPTCHAError extends Error {
  constructor(
    message: string,
    public code: DeCAPTCHAErrorCode,
    public details?: any
  ) {
    super(message);
    this.name = 'DeCAPTCHAError';
  }
}

// Component Props
export interface SimpleCaptchaProps {
  onVerify: (success: boolean) => void;
  difficulty?: Difficulty;
  challengeType?: 'image' | 'click' | 'input';
  theme?: ThemeMode;
  disabled?: boolean;
  className?: string;
}

export interface AdvancedCaptchaProps extends Omit<SimpleCaptchaProps, 'challengeType'> {
  challengeType?: 'drag-drop' | 'shuffle' | 'math';
  expirationMinutes?: number;
  onExpire?: () => void;
  allowRetry?: boolean;
  maxAttempts?: number;
}

export interface DeCAPTCHAProviderProps {
  children: React.ReactNode;
  config?: {
    theme?: ThemeMode;
    defaultDifficulty?: Difficulty;
    web3?: {
      signer?: any;
      siweEnabled?: boolean;
      didEnabled?: boolean;
    };
  };
}

// Hook Return Types
export interface UseDeCAPTCHAReturn {
  isVerified: boolean;
  verify: () => Promise<boolean>;
  reset: () => void;
  showCaptcha: () => void;
  hideCaptcha: () => void;
  setDifficulty: (level: Difficulty) => void;
}
