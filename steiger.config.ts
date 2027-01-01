import fsd from '@feature-sliced/steiger-plugin'
import { defineConfig } from 'steiger'

export default defineConfig([
  ...fsd.configs.strict,
  { ignores: ['**/routeTree.gen.ts', '**/generated/**'] },
  { rules: { 'fsd/insignificant-slice': 'off' } },
  {
    // Re-exports the generated API client
    files: ['./src/shared/api/index.ts'],
    rules: { 'fsd/no-wildcard-exports': 'off' }
  }
])
