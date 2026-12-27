import { existsSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

// Load Backend/.env locally. In CI there is no .env file;
// MONGODB_TEST_URI comes from the workflow environment instead.
if (existsSync('.env')) {
    process.loadEnvFile('.env')
}

export default defineConfig({
    test: {
        setupFiles: ['./src/tests/setup.ts'],
        // All test files share one test database, so run them one at a time.
        fileParallelism: false,
        // Connecting to Atlas can take a few seconds.
        hookTimeout: 30_000,
    },
})
