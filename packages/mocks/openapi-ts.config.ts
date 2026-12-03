import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
  input: './openapi.yaml',
  output: { path: './src/generated', postProcess: ['prettier'] },
  plugins: [
    '@hey-api/typescript',
    '@hey-api/client-fetch',
    { compatibilityVersion: 3, name: 'zod' },
    '@hey-api/sdk',
    { name: '@tanstack/react-query', queryKeys: { tags: false } },
  ],
})
