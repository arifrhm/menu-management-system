import js from '@eslint/js'
import next from 'eslint-config-next'

export default [
  js.configs.recommended,
  ...next.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
]
