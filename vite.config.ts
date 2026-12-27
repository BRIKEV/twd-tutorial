import react from '@vitejs/plugin-react'
import { twd } from 'twd-js/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    twd({
      testFilePattern: '/src/**/*.twd.test.{ts,tsx}',
      search: true,
      pace: true,
      // Turned on in the API mocking lesson.
      serviceWorker: false,
    }),
  ],
  server: {
    port: 5173,
    // Fail if the port is taken, instead of moving to another one.
    strictPort: true,
    // `npm run api` serves the sample data on port 3001.
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
