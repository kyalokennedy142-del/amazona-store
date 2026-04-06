// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // ← Use this instead of PostCSS config
  ],
  base: '/amazona-store/', // ✅ GitHub Pages requires this base path
  server: {
    port: 5174,
  },
})