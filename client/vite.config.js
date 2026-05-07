import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    host: true,        // 🔥 REQUIRED for Docker
    port: 5173,        // default Vite port
    strictPort: true   // fail if port is busy (avoids silent switching)
  }
})