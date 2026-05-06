import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  // El 'base' debe coincidir exactamente con el nombre de tu repositorio en GitHub
  base: '/Oniros/', 
  plugins: [
    react(),
    tailwindcss(),
  ],
})