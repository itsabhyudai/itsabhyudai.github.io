import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://itsabhyudai.github.io/portfolio/ (a GitHub Pages
  // project page, not a user page) — every built asset path needs this
  // prefix or the site loads as a blank white screen.
  base: '/portfolio/',
  plugins: [
    react(),
    tailwindcss()
  ],
})
