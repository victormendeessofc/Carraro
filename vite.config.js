import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Pastas de trabalho (perfil do Chrome das capturas, fotos e modelos originais)
    // não fazem parte do site: vigiar essas pastas derruba o servidor no Windows.
    watch: {
      ignored: ['**/.taste-skill/**', '**/shots/**', '**/fotos-originais/**', '**/modelos-originais/**'],
    },
  },
})
