import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you prefer no plugin, remove react import and plugin below.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
})
