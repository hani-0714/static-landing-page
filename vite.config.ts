import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite configuration for Mega HCM static landing page
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
