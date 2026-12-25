import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Плагин vite-plugin-image-optimizer убран: он ругался
// "Cannot find package 'svgo'" на favicon.svg даже с svg disabled,
// а выгода была ~3% на уже сжатых WebP. Миниатюры галереи
// генерируются скриптом scripts/make-thumbs.mjs (`npm run thumbs`).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Собственный домен boomcafeik.com отдаётся с корня (GitHub Pages custom domain)
  base: '/',
  server: {
    host: true,
    // Явный список хостов вместо true (dev-туннели + локальные адреса)
    allowedHosts: ['.loca.lt', '.trycloudflare.com', 'localhost', '127.0.0.1'],
  },
})
