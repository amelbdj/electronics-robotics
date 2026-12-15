# Plateforme d'apprentissage

Mon site perso pour retrouver mes cours, mon planning et ma progression.
Il lit directement les fichiers Markdown du dépôt : **je n'ai jamais besoin de toucher au code pour ajouter un cours.**

## Lancer le site sur mon ordinateur

```bash
cd platform
npm install      # une seule fois : installe Vite et marked
npm run dev      # ouvre http://localhost:5173 ; la page se recharge à chaque modification
```

## Ajouter du contenu

| Je veux… | Je fais… |
|---|---|
| Ajouter un cours | Je crée un `.md` dans le dossier de la phase (`fundamentals/`, `esp32/`, `sensors/`…), préfixé `02-`, `03-`… pour l'ordre. |
| Ajouter un TP | Je crée un dossier `tpXX-nom/` avec un `README.md` (à partir du modèle). Il apparaît dans « Exercices et TP ». |
| Ajouter des exercices | Je crée un `.md` dans `exercises/`. |
| Modifier le planning | J'édite les tableaux de `notes/programme-formation.md` (lignes `| S17 | … |`). |
| Avoir des cases cochables | J'écris `- [ ] ma tâche` dans n'importe quel fichier. |

Le titre affiché est la première ligne `# Titre` du fichier.

## Comment c'est construit

| Fichier | Rôle |
|---|---|
| `index.html` | Le squelette de la page (menu + zone de contenu). |
| `src/main.js` | Point d'entrée : navigation (routeur par `#/…`) et affichage de chaque page. |
| `src/content.js` | Trouve tous les `.md` avec `import.meta.glob` et les classe par phase. |
| `src/planning.js` | Lit `notes/programme-formation.md` et en extrait phases et séances. |
| `src/markdown.js` | Convertit le Markdown en HTML (`marked`), réécrit les liens, active les cases. |
| `src/progress.js` | Sauvegarde statuts et cases dans `localStorage` (+ export/import JSON). |
| `src/style.css` | L'apparence, avec thème clair et sombre via des variables CSS. |
| `vite.config.js` | Réglages de Vite (chemins relatifs, accès au dossier parent). |

Choix volontaires : pas de framework (tout est du JavaScript lisible), une seule bibliothèque (`marked`), pas de serveur.

## Mise en ligne

À chaque `git push` sur `main`, la GitHub Action `.github/workflows/deploy.yml` compile le site et le publie sur GitHub Pages.

> ⚠️ La progression est stockée **dans le navigateur**. Changer d'ordinateur ou vider les données du site l'efface :
> pense à l'exporter depuis la page « Ma sauvegarde ».
