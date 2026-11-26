import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from the root of https://itsabhyudai.github.io/ (a GitHub Pages
  // user site, which requires the repo to be named itsabhyudai.github.io).
  base: '/',
  plugins: [
    react(),
    tailwindcss()
  ],
})
