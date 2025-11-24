# Changelog

## v0.1.0 - Initial Release

### Package Naming
- Package name: `decaptcha`
- Brand name: **deCAPTCHA**

### Core Components
- `SimpleCaptcha` - Basic CAPTCHA with image, click, and input challenges
- `AdvancedCaptcha` - Enhanced CAPTCHA with drag-drop, shuffle, and math challenges

### Provider & Context
- `DeCAPTCHAProvider` - Global configuration provider
- `DeCAPTCHAContext` - React context for state management

### Hooks
- `useDeCAPTCHA()` - Main hook for programmatic control
- `useCaptchaState()` - Internal state management hook
- `useWeb3Integration()` - Web3 wallet integration hook

### Web3 Adapters
- `EthersAdapter` - Ethers.js integration
- `createWagmiAdapter()` - Wagmi hooks integration
- `withCaptchaProtection()` - Transaction protection wrapper

### Types & Errors
- `DeCAPTCHAError` - Custom error class
- `DeCAPTCHAErrorCode` - Error code enum
- `DeCAPTCHAProviderProps` - Provider props interface
- `UseDeCAPTCHAReturn` - Hook return type interface

### Build & Development
- Package manager: **pnpm**
- Build tool: Vite
- Output formats: ESM and CJS
- TypeScript declarations included

### Features
- ✅ 6 challenge types (image, click, input, drag-drop, shuffle, math)
- ✅ 3 difficulty levels (easy, medium, hard)
- ✅ Theme support (light, dark, auto)
- ✅ Expiration timers
- ✅ Attempt limits
- ✅ Web3 wallet integration
- ✅ Transaction protection
- ✅ Fully typed with TypeScript
