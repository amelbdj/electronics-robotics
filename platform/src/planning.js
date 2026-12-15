// ---------------------------------------------------------------------------
// planning.js : construire le planning à partir de notes/programme-formation.md
//
// On "parse" (analyse) le Markdown ligne par ligne :
//   "## Phase 2 : Découverte de l'ESP32 (≈ 4 semaines)"  -> une nouvelle phase
//   "| S9 | Qu'est-ce qu'un microcontrôleur ? |"         -> une séance
//   toute autre ligne de texte                          -> description de la phase
// Modifier le fichier programme suffit donc à mettre à jour le planning.
// ---------------------------------------------------------------------------
import { findDoc, PHASES } from './content.js';

const PROGRAM_PATH = 'notes/programme-formation.md';

export function buildPlanning() {
  const doc = findDoc(PROGRAM_PATH);
  if (!doc) return [];

  const phases = [];
  let current = null;

  for (const line of doc.markdown.split('\n')) {
    // Expression régulière : "## Phase <chiffre> : <titre> (<durée>)", durée facultative.
    const phaseMatch = line.match(/^##\s+Phase\s+(\d+)\s*:\s*(.+?)(?:\s*\(([^)]*)\))?\s*$/);
    if (phaseMatch) {
      const num = Number(phaseMatch[1]);
      current = {
        num,
        title: phaseMatch[2],
        duration: phaseMatch[3] ?? '',
        color: PHASES.find((p) => p.num === num)?.color ?? 'brown',
        sessions: [],
        description: [],
      };
      phases.push(current);
      continue;
    }
    // Un autre titre "## ..." termine la phase en cours.
    if (line.startsWith('#')) { current = null; continue; }
    if (!current) continue;

    // Ligne de tableau : "| S12 | PWM : faire varier ... |"
    const sessionMatch = line.match(/^\|\s*(S\d+)\s*\|\s*(.+?)\s*\|\s*$/);
    if (sessionMatch) {
      current.sessions.push({ id: sessionMatch[1], label: sessionMatch[2] });
    } else if (line.trim() && !line.startsWith('|') && !line.startsWith('>')) {
      current.description.push(line.trim());
    }
  }

  // Les phases 3 à 6 n'ont pas encore de tableau de séances : on leur donne
  // une séance unique "P3", "P4"... pour pouvoir quand même suivre leur avancement.
  for (const phase of phases) {
    if (phase.sessions.length === 0) {
      phase.sessions.push({ id: `P${phase.num}`, label: 'Phase entière (le détail des séances viendra plus tard)' });
    }
  }
  return phases;
}
