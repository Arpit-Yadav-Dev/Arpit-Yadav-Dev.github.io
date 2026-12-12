import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// User site (arpit-yadav-dev.github.io) is served from the root, so base is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
