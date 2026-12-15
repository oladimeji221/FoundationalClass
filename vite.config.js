import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' lets the built site run from any folder (XAMPP subfolder or any web host)
export default defineConfig({
  plugins: [vue()],
  base: './',
})
