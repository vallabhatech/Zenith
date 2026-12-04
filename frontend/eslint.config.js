import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      // UI primitives intentionally export their variants alongside components.
      'react-refresh/only-export-components': 'off',
      // Existing graph and browser speech APIs use vendor-defined runtime shapes.
      '@typescript-eslint/no-explicit-any': 'warn',
      // This heuristic flags intentional state synchronization used by the app.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
])
