import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/ThuGuiLynn/', // Thay 'love-app' bằng tên repository của bạn
})