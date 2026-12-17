import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'coverage-e2e', '.nyc_output', 'cypress/screenshots', 'cypress/videos', 'public/mockServiceWorker.js']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    // Reglas propias del proyecto (además de las recomendadas)
    rules: {
      eqeqeq: 'error', // Siempre === y !==, nunca == o !=
      'prefer-const': 'error', // Usar const si la variable no se reasigna
      'no-console': 'warn', // No dejar console.log olvidados
      'no-var': 'error', // Usar let o const, nunca var
      // Los comentarios deben empezar con mayúscula (como el ejemplo de la guía)
      'capitalized-comments': ['warn', 'always', { ignoreConsecutiveComments: true }],
    },
  },
  // Pruebas: Jest define test, expect, describe, etc.
  {
    files: ['**/*.test.{js,jsx}', 'jest.setup.js'],
    languageOptions: { globals: { ...globals.browser, ...globals.jest } },
  },
  // Pruebas E2E: Cypress define cy, Cypress, describe, it, beforeEach, etc.
  {
    files: ['cypress/**/*.js'],
    languageOptions: { globals: { ...globals.browser, ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } },
  },
  // Archivos de configuración en CommonJS
  {
    files: ['**/*.cjs'],
    languageOptions: { globals: globals.node, sourceType: 'commonjs' },
  },
])
