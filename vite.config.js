// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // ← Use this instead of PostCSS config
  ],
  base: './', // Use relative base paths for GitHub Pages asset loading
  server: {
    port: 5174,
  },
})