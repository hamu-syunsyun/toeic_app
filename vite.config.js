import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages にプロジェクトページとして置く場合は VITE_BASE=/toeic_app/ を渡す
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
