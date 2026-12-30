import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Le mode "apercu" regroupe tout le site dans un seul fichier HTML.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'apercu' ? [react(), viteSingleFile()] : [react()],
  build: { outDir: mode === 'apercu' ? 'dist-apercu' : 'dist' },
}))
