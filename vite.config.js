import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  // Multi-page app configuration
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        login: 'login.html',
        nota: 'nota.html',
      }
    }
  }
})
