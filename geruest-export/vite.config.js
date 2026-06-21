import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Eine Origin: Vite (Frontend) im Dev unter :5173, API-Aufrufe werden an den
// Express-Server (:3001) weitergereicht. In Produktion liefert Express das
// gebaute dist/ und die /api-Routen aus demselben Prozess aus.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
