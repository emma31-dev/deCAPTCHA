# Decap Design Document

## Overview

Decap is a React-based NPM package that provides Web3-aware CAPTCHA components for decentralized applications. The architecture follows a modular approach with two main component variants (SimpleCaptcha and AdvancedCaptcha), a custom React hook for programmatic control, and integration adapters for popular Web3 libraries (Ethers.js and Wagmi).

The package is designed to be:
- **Plug-and-play**: Minimal configuration required for basic usage
- **Web3-native**: Deep integration with wallet signers and blockchain interactions
- **Flexible**: Multiple challenge types and customization options
- **Developer-friendly**: Clean API, TypeScript support, comprehensive documentation

## Architecture

### High-Level Component Structure

```
decap/
├── components/
│   ├── SimpleCaptcha/
│   │   ├── SimpleCaptcha.tsx
│   │   ├── challenges/
│   │   │   ├── ImageChallenge.tsx
│   │   │   ├── ClickChallenge.tsx
│   │   │   └── InputChallenge.tsx
│   │   └── SimpleCaptcha.styles.ts
│   │
│   └── AdvancedCaptcha/
│       ├── AdvancedCaptcha.tsx
│       ├── challenges/
│       │   ├── DragDropChallenge.tsx
│       │   ├── ShuffleChallenge.tsx
│       │   └── MathChallenge.tsx
│       └── AdvancedCaptcha.styles.ts
│
├── hooks/
│   ├── useDecap.ts
│   ├── useCaptchaState.ts
│   └── useWeb3Integration.ts
│
├── providers/
│   └── DecapProvider.tsx
│
├── adapters/
│   ├── EthersAdapter.ts
│   └── WagmiAdapter.ts
│
├── utils/
│   ├── challengeGenerator.ts
│   ├── verification.ts
│   └── theme.ts
│
└── types/
    └── index.ts
```

### Design Principles

1. **Component Composition**: SimpleCaptcha and AdvancedCaptcha share common logic through hooks and utilities
2. **Provider Pattern**: DecapProvider wraps the application to provide global configuration and state
3. **Adapter Pattern**: Web3 library integrations are abstracted through adapters for flexibility
4. **Hook-based Control**: useDecap hook exposes imperative API for advanced use cases
5. **Theme System**: CSS-in-JS with theme tokens for light/dark/auto modes

## Components and Interfaces

### SimpleCaptcha Component

**Purpose**: Basic CAPTCHA component with essential verification functionality

**Props Interface**:
```typescript
interface SimpleCaptchaProps {
  onVerify: (success: boolean) => void;
  difficulty?: 'easy' | 'medium' | 'hard';
  challengeType?: 'image' | 'click' | 'input';
  theme?: 'light' | 'dark' | 'auto';
  disabled?: boolean;
  className?: string;
}
```

**Behavior**:
- Renders selected challenge type (defaults to 'image')
- Manages internal verification state
- Calls onVerify callback on completion
- Prevents interaction when disabled prop is true
- Adjusts challenge complexity based on difficulty prop

### AdvancedCaptcha Component

**Purpose**: Enhanced CAPTCHA with multiple challenge types and expiration

**Props Interface**:
```typescript
interface AdvancedCaptchaProps extends SimpleCaptchaProps {
  challengeType?: 'drag-drop' | 'shuffle' | 'math' | 'logic';
  expirationMinutes?: number;
  onExpire?: () => void;
  allowRetry?: boolean;
  maxAttempts?: number;
}
```

**Behavior**:
- Supports advanced challenge types
- Implements expiration timer that invalidates verification
- Tracks attempt count and enforces maxAttempts limit
- Calls onExpire callback when time limit is reached

### DecapProvider Component

**Purpose**: Global configuration and state management

**Props Interface**:
```typescript
interface DecapProviderProps {
  children: React.ReactNode;
  config?: {
    theme?: 'light' | 'dark' | 'auto';
    defaultDifficulty?: 'easy' | 'medium' | 'hard';
    web3?: {
      signer?: any; // Ethers Signer or Wagmi hook result
      siweEnabled?: boolean;
      didEnabled?: boolean;
    };
  };
}
```

**Behavior**:
- Provides theme context to all Decap components
- Manages Web3 signer integration
- Stores global configuration options

### useDecap Hook

**Purpose**: Programmatic control over CAPTCHA behavior

**Return Interface**:
```typescript
interface UseDecapReturn {
  isVerified: boolean;
  verify: () => Promise<boolean>;
  reset: () => void;
  showCaptcha: () => void;
  hideCaptcha: () => void;
  setDifficulty: (level: 'easy' | 'medium' | 'hard') => void;
}
```

**Usage Example**:
```typescript
const { isVerified, verify, reset } = useDecap();

const handleTransfer = async () => {
  if (!isVerified) {
    const verified = await verify();
    if (!verified) return;
  }
  // Proceed with transfer
};
```

## Data Models

### Verification State

```typescript
interface VerificationState {
  isVerified: boolean;
  verifiedAt: Date | null;
  expiresAt: Date | null;
  attemptCount: number;
  challengeId: string;
}
```

### Challenge Configuration

```typescript
interface ChallengeConfig {
  type: ChallengeType;
  difficulty: 'easy' | 'medium' | 'hard';
  data: ChallengeData; // Varies by challenge type
  solution: string | number | object;
}

type ChallengeType = 
  | 'image' 
  | 'click' 
  | 'input' 
  | 'drag-drop' 
  | 'shuffle' 
  | 'math' 
  | 'logic';

interface ChallengeData {
  // Challenge-specific data structure
  // e.g., for image: { imageUrl: string, targetObjects: string[] }
  // e.g., for math: { equation: string, answer: number }
}
```

### Web3 Integration State

```typescript
interface Web3State {
  signer: any | null;
  address: string | null;
  isConnected: boolean;
  siweSession: SIWESession | null;
  didCredential: DIDCredential | null;
}

interface SIWESession {
  message: string;
  signature: string;
  address: string;
  expiresAt: Date;
}

interface DIDCredential {
  did: string;
  proof: string;
  issuedAt: Date;
}
```

## Web3 Integration

### Ethers.js Adapter

**Purpose**: Integrate with Ethers.js v5/v6 signers

**Implementation Approach**:
```typescript
class EthersAdapter {
  constructor(private signer: ethers.Signer) {}
  
  async getAddress(): Promise<string> {
    return await this.signer.getAddress();
  }
  
  async signMessage(message: string): Promise<string> {
    return await this.signer.signMessage(message);
  }
  
  async interceptTransaction(tx: any): Promise<boolean> {
    // Show CAPTCHA before allowing transaction
    // Return true if verified, false otherwise
  }
}
```

### Wagmi Adapter

**Purpose**: Integrate with Wagmi hooks

**Implementation Approach**:
```typescript
function useWagmiAdapter() {
  const { data: signer } = useSigner();
  const { address } = useAccount();
  
  return {
    signer,
    address,
    signMessage: useSignMessage(),
    // CAPTCHA interception logic
  };
}
```

### Transaction Interception

**Strategy**: Wrap contract call methods to inject CAPTCHA verification

```typescript
function withCaptchaProtection(contractMethod: Function) {
  return async (...args: any[]) => {
    const verified = await showCaptchaAndVerify();
    if (!verified) {
      throw new Error('CAPTCHA verification required');
    }
    return contractMethod(...args);
  };
}
```

## Challenge Generation

### Challenge Generator Utility

**Purpose**: Generate random challenges based on type and difficulty

**Key Functions**:
- `generateImageChallenge(difficulty)`: Creates image-based challenges
- `generateMathChallenge(difficulty)`: Creates mathematical puzzles
- `generateShuffleChallenge(difficulty)`: Creates image shuffle puzzles
- `generateDragDropChallenge(difficulty)`: Creates drag-and-drop challenges

**Difficulty Scaling**:
- **Easy**: Simple patterns, 3-4 elements, 30+ seconds
- **Medium**: Moderate complexity, 5-6 elements, 20-30 seconds
- **Hard**: Complex patterns, 7+ elements, 10-20 seconds

### Verification Logic

**Client-Side Verification**:
- Compare user input against generated solution
- Implement tolerance for minor variations (e.g., click position within bounds)
- Track attempt count and implement rate limiting

**Security Considerations**:
- Generate challenges with sufficient entropy
- Avoid predictable patterns
- Implement attempt limits to prevent brute force
- Consider server-side verification for production use (future enhancement)

## Theming System

### Theme Structure

```typescript
interface Theme {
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
```

### Theme Modes

- **Light Theme**: High contrast, light backgrounds
- **Dark Theme**: Reduced eye strain, dark backgrounds
- **Auto Theme**: Detects system preference using `prefers-color-scheme` media query

### Implementation

Use CSS-in-JS (styled-components or emotion) with theme provider:

```typescript
const lightTheme: Theme = { /* light theme values */ };
const darkTheme: Theme = { /* dark theme values */ };

function getTheme(mode: 'light' | 'dark' | 'auto'): Theme {
  if (mode === 'auto') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? darkTheme : lightTheme;
  }
  return mode === 'dark' ? darkTheme : lightTheme;
}
```

## Error Handling

### Error Types

```typescript
class DecapError extends Error {
  constructor(
    message: string,
    public code: DecapErrorCode,
    public details?: any
  ) {
    super(message);
    this.name = 'DecapError';
  }
}

enum DecapErrorCode {
  VERIFICATION_FAILED = 'VERIFICATION_FAILED',
  EXPIRED = 'EXPIRED',
  MAX_ATTEMPTS_REACHED = 'MAX_ATTEMPTS_REACHED',
  WEB3_NOT_CONNECTED = 'WEB3_NOT_CONNECTED',
  SIGNER_UNAVAILABLE = 'SIGNER_UNAVAILABLE',
  INVALID_CONFIGURATION = 'INVALID_CONFIGURATION',
}
```

### Error Handling Strategy

1. **Component Level**: Catch and display user-friendly error messages
2. **Hook Level**: Return error state for programmatic handling
3. **Provider Level**: Log errors and provide fallback behavior
4. **Web3 Integration**: Handle wallet connection errors gracefully

### User Feedback

- Display clear error messages for verification failures
- Show retry options when appropriate
- Provide helpful hints for challenge completion
- Indicate when Web3 connection is required but unavailable

## Testing Strategy

### Unit Tests

**Target**: Individual functions and utilities
- Challenge generation logic
- Verification algorithms
- Theme utilities
- Adapter methods

**Tools**: Jest, React Testing Library

### Component Tests

**Target**: Component rendering and interaction
- SimpleCaptcha component behavior
- AdvancedCaptcha component behavior
- Challenge component interactions
- Theme switching

**Tools**: Jest, React Testing Library, user-event

### Integration Tests

**Target**: Component integration with hooks and providers
- DecapProvider context propagation
- useDecap hook integration
- Web3 adapter integration
- End-to-end verification flow

**Tools**: Jest, React Testing Library

### Manual Testing

**Target**: Visual appearance and user experience
- Theme consistency across components
- Challenge usability
- Responsive design
- Browser compatibility

## Package Structure

### Build Configuration

- **Bundler**: Rollup or Vite for library mode
- **Output Formats**: ESM and CJS
- **TypeScript**: Generate .d.ts declaration files
- **CSS**: Bundle styles with components or provide separate stylesheet

### Package.json Configuration

```json
{
  "name": "decap",
  "version": "0.1.0",
  "main": "./dist/index.cjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  },
  "peerDependencies": {
    "react": "^17.0.0 || ^18.0.0",
    "react-dom": "^17.0.0 || ^18.0.0"
  },
  "optionalDependencies": {
    "ethers": "^5.0.0 || ^6.0.0",
    "wagmi": "^1.0.0 || ^2.0.0"
  }
}
```

### Documentation Structure

```
README.md
├── Installation
├── Quick Start
├── Basic Usage (SimpleCaptcha)
├── Advanced Usage (AdvancedCaptcha)
├── Web3 Integration
├── Theming
├── API Reference
└── Examples
```

## Implementation Phases

The implementation will follow the MVP stages outlined:

1. **Stage 1**: SimpleCaptcha component with basic challenges
2. **Stage 2**: Web3 integration with Ethers/Wagmi adapters
3. **Stage 3**: AdvancedCaptcha component with complex challenges
4. **Stage 4**: Developer experience (theming, hooks, documentation, NPM publish)

Each stage builds incrementally on the previous, ensuring a working package at each milestone.
