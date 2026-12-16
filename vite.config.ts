import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativa: funciona na raiz de um domínio e também em uma pasta de prévia
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? { outDir: '.ssr', emptyOutDir: true, rollupOptions: { input: 'src/entry-server.tsx' } }
    : { outDir: 'dist', rollupOptions: { input: ['index.html', 'privacidade.html', 'termos.html', 'contato.html'] } },
}))
