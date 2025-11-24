# deCAPTCHA - Quick Start Guide

## 🚀 Installation

```bash
pnpm install
```

This single command installs all required dependencies.

## 🔨 Build

```bash
pnpm run build
```

Creates production-ready files in `dist/`:
- `dist/index.mjs` - ES Module
- `dist/index.cjs` - CommonJS
- `dist/index.d.ts` - TypeScript declarations

## 📦 Package Structure

```
decaptcha/
├── src/
│   ├── components/
│   │   ├── SimpleCaptcha/          # Basic CAPTCHA component
│   │   └── AdvancedCaptcha/        # Advanced CAPTCHA with timers
│   ├── hooks/
│   │   ├── useDeCAPTCHA.ts         # Main hook for programmatic control
│   │   ├── useCaptchaState.ts      # State management
│   │   └── useWeb3Integration.ts   # Web3 wallet integration
│   ├── providers/
│   │   └── DecapProvider.tsx       # Global config provider
│   ├── adapters/
│   │   ├── EthersAdapter.ts        # Ethers.js integration
│   │   └── WagmiAdapter.ts         # Wagmi integration
│   ├── utils/
│   │   ├── challengeGenerator.ts   # Challenge creation logic
│   │   ├── verification.ts         # Verification logic
│   │   └── theme.ts                # Theme system
│   ├── types/
│   │   └── index.ts                # TypeScript definitions
│   └── index.ts                    # Main export file
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## ✅ Build Status

All TypeScript errors have been fixed:
- ✅ No implicit `any` types
- ✅ All callbacks properly typed
- ✅ No unused variables
- ✅ Consistent naming (deCAPTCHA)
- ✅ Package manager set to pnpm

## 🎯 Next Steps

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Build Package
```bash
pnpm run build
```

### 3. Test Locally
```bash
pnpm link
```

Then in your test project:
```bash
pnpm link decaptcha
```

### 4. Use in Your App
```tsx
import { SimpleCaptcha, DeCAPTCHAProvider } from 'decaptcha';

function App() {
  return (
    <DeCAPTCHAProvider config={{ theme: 'dark' }}>
      <SimpleCaptcha
        onVerify={(success) => console.log('Verified:', success)}
        difficulty="medium"
        challengeType="image"
      />
    </DeCAPTCHAProvider>
  );
}
```

## 📚 Documentation

- **README.md** - Full API documentation and examples
- **INSTALL.md** - Detailed installation instructions
- **BUILD_STATUS.md** - Current build status and diagnostics
- **CHANGELOG.md** - Version history and features

## 🔧 Development Commands

```bash
# Install dependencies
pnpm install

# Build for production
pnpm run build

# Watch mode (rebuild on changes)
pnpm run dev

# Type check only (no build)
pnpm run type-check
```

## 🌟 Features

- ✅ 6 Challenge Types (image, click, input, drag-drop, shuffle, math)
- ✅ 3 Difficulty Levels (easy, medium, hard)
- ✅ Theme Support (light, dark, auto)
- ✅ Expiration Timers
- ✅ Attempt Limits
- ✅ Web3 Integration (Ethers.js & Wagmi)
- ✅ Transaction Protection
- ✅ Full TypeScript Support
- ✅ ESM & CJS Outputs

## 📝 License

MIT

---

**Ready to build?** Run `pnpm install` to get started!
