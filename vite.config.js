import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/langflow-api': {
        target: 'https://langflow.hybware.com.br',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/langflow-api/, '')
      }
    }
  }
})
