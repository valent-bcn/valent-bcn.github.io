import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative URLs work both at the domain root and under a repo subpath.
  base: './',
  plugins: [react(), tailwindcss()],
})
