# Installation Instructions

## Install Dependencies

Run the following command to install all required dependencies:

```bash
pnpm install
```

This will install:
- React and React DOM (peer dependencies for development)
- TypeScript
- Vite (build tool)
- vite-plugin-dts (TypeScript declaration generation)
- Type definitions for React

## Build the Package

```bash
npm run build
```

This will create the distribution files in the `dist/` directory with both ESM and CJS formats.

## Development

To watch for changes during development:

```bash
npm run dev
```

## Type Checking

To check TypeScript types without building:

```bash
npm run type-check
```

## Project Structure

```
decap/
├── src/
│   ├── components/
│   │   ├── SimpleCaptcha/
│   │   │   ├── SimpleCaptcha.tsx
│   │   │   └── challenges/
│   │   │       ├── ImageChallenge.tsx
│   │   │       ├── ClickChallenge.tsx
│   │   │       └── InputChallenge.tsx
│   │   └── AdvancedCaptcha/
│   │       ├── AdvancedCaptcha.tsx
│   │       └── challenges/
│   │           ├── DragDropChallenge.tsx
│   │           ├── ShuffleChallenge.tsx
│   │           └── MathChallenge.tsx
│   ├── hooks/
│   │   ├── useDecap.ts
│   │   ├── useCaptchaState.ts
│   │   └── useWeb3Integration.ts
│   ├── providers/
│   │   └── DecapProvider.tsx
│   ├── adapters/
│   │   ├── EthersAdapter.ts
│   │   └── WagmiAdapter.ts
│   ├── utils/
│   │   ├── challengeGenerator.ts
│   │   ├── verification.ts
│   │   └── theme.ts
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Next Steps

After installation, you can:
1. Build the package with `pnpm run build`
2. Test locally with `pnpm link`
3. Publish to NPM with `pnpm publish`

See README.md for usage examples and API documentation.
