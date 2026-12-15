// Configuration de Vite (l'outil qui lance le site en local et le "compile" pour GitHub Pages).
import { defineConfig } from 'vite';

export default defineConfig({
  // Chemins relatifs : le site fonctionne quelle que soit l'adresse
  // (ex. https://amelbdj.github.io/electronics-robotics/).
  base: './',
  server: {
    // Les cours sont dans le dossier parent (../fundamentals, ../esp32...).
    // Par défaut Vite refuse de lire hors de platform/ : on l'autorise.
    fs: { allow: ['..'] },
  },
});
