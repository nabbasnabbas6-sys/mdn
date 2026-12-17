import { defineConfig } from 'vite';

// Chemins relatifs : le site fonctionne aussi bien à la racine d'un domaine
// (Cloudflare) que dans un sous-dossier (GitHub Pages : /mdn/).
export default defineConfig({
  base: './',
});
