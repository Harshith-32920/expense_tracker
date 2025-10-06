import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint'

export default defineConfig({
  plugins: [
    react(),
    eslint({
      failOnWarning: false, // build won't fail on warnings
      failOnError: false,   // build won't fail on errors
    }),
  ],
})