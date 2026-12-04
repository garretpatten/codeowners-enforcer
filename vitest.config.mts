import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    globals: true,
    clearMocks: true,
    setupFiles: ['tests/setup.ts'],
    coverage: {
      // Opt-in via `npm run test:coverage`; plain `npm test` stays fast and
      // does not produce a report nobody reads.
      enabled: false,
      reporter: ['text', 'lcov'],
      include: ['src/**/*.ts'],
      // Enforced whenever coverage runs (CI uses `npm run test:coverage`).
      thresholds: {
        lines: 90,
        branches: 85,
      },
    },
  },
});
