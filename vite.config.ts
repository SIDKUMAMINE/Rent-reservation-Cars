import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Un site de test ne doit pas apparaître dans les moteurs de recherche.
const noindex: Plugin = {
  name: 'noindex',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }],
}

// Le mode "apercu" regroupe tout le site dans un seul fichier HTML.
export default defineConfig(({ mode }) => ({
  // Chemins relatifs : le site fonctionne aussi dans un sous-dossier, comme sur GitHub Pages.
  base: './',
  plugins: [
    react(),
    mode === 'apercu' && viteSingleFile(),
    loadEnv(mode, '.').VITE_TEST_SITE === 'true' && noindex,
  ],
  build: { outDir: mode === 'apercu' ? 'dist-apercu' : 'dist' },
}))
