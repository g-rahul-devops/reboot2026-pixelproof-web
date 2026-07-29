import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://pixelproof-backend-191659747993.europe-west2.run.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
