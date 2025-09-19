import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: 'globalThis',
    'process.env': {}
  },
  optimizeDeps: {
    include: ['three', 'panolens', 'marzipano']
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          panorama: ['three', 'panolens', 'marzipano'],
          ui: ['framer-motion', '@tanstack/react-query']
        }
      }
    }
  }
})
