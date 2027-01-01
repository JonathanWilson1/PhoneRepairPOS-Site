import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The site is a static export with `images.unoptimized`, so next/image
      // optimises nothing and a plain <img> costs nothing.
      '@next/next/no-img-element': 'off',
    },
  },
  {
    // Both read browser-only state (localStorage, the resolved theme) after
    // hydration. A static export has no server value to start from, so setting
    // state once on mount is the point.
    files: [
      'src/components/CookieBanner.tsx',
      'src/components/ThemeToggle.tsx',
    ],
    rules: { 'react-hooks/set-state-in-effect': 'off' },
  },
  {
    // /check probes vendor-specific browser APIs (userAgentData,
    // navigator.connection and the like) that lib.dom has no types for.
    files: ['src/app/check/page.tsx'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
