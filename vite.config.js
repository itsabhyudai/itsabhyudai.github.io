import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Production is served from https://itsabhyudai.github.io/portfolio/ (a
  // GitHub Pages project page), so built asset paths need the /portfolio/
  // prefix or the site loads as a blank screen. The dev server runs at the
  // root (http://localhost:5173/) instead.
  base: command === 'build' ? '/portfolio/' : '/',
  plugins: [
    react(),
    tailwindcss()
  ],
}))
