import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the built site works both at the top of its own
  // address and under thereclab.ai/cv/ (where the main site passes requests through).
  base: './',
  plugins: [react()],
  server: { port: 5174, host: true },
})
