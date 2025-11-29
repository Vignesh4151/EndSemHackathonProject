import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  root: ".",
  build: { outDir: "dist" },
  server: {
    open: "/login.html",
  },
  plugins: [react()],
})
