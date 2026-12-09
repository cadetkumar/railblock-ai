import { defineConfig } from 'vitest/config';

process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/railblock_ai_test';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    hookTimeout: 30000,
    testTimeout: 30000,
    reporters: ['verbose'],
    poolOptions: {
      threads: {
        singleThread: true,
      },
    },
  },
});
