import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' deixa o site funcionar em qualquer pasta ou domínio.
export default defineConfig({
  base: './',
  plugins: [react()],
})
