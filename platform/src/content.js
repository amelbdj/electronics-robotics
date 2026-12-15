// ---------------------------------------------------------------------------
// content.js : trouver et classer tous les fichiers Markdown du dépôt.
//
// Idée clé : on ne liste AUCUN cours à la main. Vite lit les dossiers au
// moment de la compilation grâce à import.meta.glob. Ajouter un fichier .md
// dans fundamentals/, esp32/... suffit pour qu'il apparaisse sur le site.
// ---------------------------------------------------------------------------

// Les 6 phases du programme. La couleur de chaque phase suit le code des
// couleurs des résistances : 1 = marron, 2 = rouge, 3 = orange, 4 = jaune,
// 5 = vert, 6 = bleu. Tu le retrouveras en électronique !
export const PHASES = [
  { num: 1, folder: 'fundamentals', title: "Fondamentaux de l'électronique", color: 'brown' },
  { num: 2, folder: 'esp32', title: "Découverte de l'ESP32", color: 'red' },
  { num: 3, folder: 'sensors', title: 'Capteurs et communication', color: 'orange' },
  { num: 4, folder: 'actuators', title: 'Actionneurs et mécanique', color: 'yellow' },
  { num: 5, folder: 'robotics', title: 'Robotique', color: 'green' },
  { num: 6, folder: 'projects', title: 'Projets personnels', color: 'blue' },
];

// import.meta.glob renvoie un objet { chemin: contenu }.
// - eager: true  -> les fichiers sont inclus directement (pas de chargement différé)
// - query '?raw' -> on veut le texte brut du fichier, pas un module JS
// Les chemins sont relatifs à ce fichier : ../../ = racine du dépôt.
const files = import.meta.glob(
  [
    '../../*.md',
    '../../{fundamentals,esp32,sensors,actuators,robotics,projects,exercises,notes}/**/*.md',
  ],
  { query: '?raw', import: 'default', eager: true },
);

// Transforme "../../esp32/tp01-led/README.md" en "esp32/tp01-led/README.md".
const clean = (path) => path.replace(/^(\.\.\/)+/, '');

// Le titre d'un document = sa première ligne qui commence par "# ".
function extractTitle(markdown, path) {
  const line = markdown.split('\n').find((l) => l.startsWith('# '));
  return line ? line.slice(2).trim() : path.split('/').pop().replace('.md', '');
}

// Déduit le type de document à partir de son emplacement.
function detectKind(path) {
  if (path.startsWith('exercises/')) return 'exercice';
  if (path.startsWith('notes/')) return 'note';
  if (path.startsWith('projects/')) return 'projet';
  // Un dossier dont le nom commence par "tp" (ex. tp01-led-clignotante) = un TP.
  if (/\/tp[^/]*\//.test(path)) return 'tp';
  if (!path.includes('/')) return 'accueil';
  return 'cours';
}

// Liste finale de tous les documents, triée par chemin
// (d'où l'intérêt de préfixer les fichiers par 01-, 02-...).
export const DOCS = Object.entries(files)
  .map(([rawPath, markdown]) => {
    const path = clean(rawPath);
    const folder = path.split('/')[0];
    return {
      path, // identifiant unique, utilisé aussi dans l'URL
      markdown,
      title: extractTitle(markdown, path),
      kind: detectKind(path),
      phase: PHASES.find((p) => p.folder === folder) ?? null,
      // Les fichiers commençant par "_" (ex. _modele-fiche-projet.md) sont des modèles.
      isTemplate: path.split('/').pop().startsWith('_'),
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

export const findDoc = (path) => DOCS.find((d) => d.path === path);

// Documents d'une phase donnée (cours, TP, projets), sans les modèles.
export const docsOfPhase = (phase) =>
  DOCS.filter((d) => d.phase === phase && !d.isTemplate);
