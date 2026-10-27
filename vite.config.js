import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from https://nikithamatta12.github.io/Nikithamatta_portfolio/
export default defineConfig({
  base: '/Nikithamatta_portfolio/',
  plugins: [react(), tailwindcss()],
})
