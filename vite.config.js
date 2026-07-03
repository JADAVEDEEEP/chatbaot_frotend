import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/documentapi': {
        target: 'https://user-chatboat.onrender.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
