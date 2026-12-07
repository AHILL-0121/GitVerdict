import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...typescript,
  { ignores: ['.next/**', 'next-env.d.ts'] },
  {
    rules: {
      // GitHub and Groq payloads are untyped and validated by hand.
      '@typescript-eslint/no-explicit-any': 'off',
      // Fonts are loaded once in the App Router root layout.
      '@next/next/no-page-custom-font': 'off',
      // Reading browser storage after mount is intentional (it is unavailable during SSR).
      'react-hooks/set-state-in-effect': 'off',
    },
  },
];

export default config;
