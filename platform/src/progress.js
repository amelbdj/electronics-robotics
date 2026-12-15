// ---------------------------------------------------------------------------
// progress.js : sauvegarder ma progression dans le navigateur (localStorage).
//
// localStorage est un petit stockage clé/valeur propre à chaque site et à
// chaque navigateur. Il ne contient que du texte : on y range donc un objet
// converti en JSON. Attention : il n'est pas synchronisé entre deux
// ordinateurs, d'où les fonctions d'export / import plus bas.
// ---------------------------------------------------------------------------
const KEY = 'atelier-progression-v1';

// Les 3 statuts possibles d'une séance, dans l'ordre du cycle.
export const STATUSES = ['a-faire', 'en-cours', 'validee'];
export const STATUS_LABELS = { 'a-faire': 'À faire', 'en-cours': 'En cours', validee: 'Validée' };

// Forme des données : { sessions: { S1: 'validee' }, checks: { 'chemin.md': [true, false] } }
function load() {
  try {
    return { sessions: {}, checks: {}, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return { sessions: {}, checks: {} }; // données absentes ou abîmées : on repart à zéro
  }
}

let state = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// --- Séances du planning ---
export const sessionStatus = (id) => state.sessions[id] ?? 'a-faire';

export function cycleSessionStatus(id) {
  const next = STATUSES[(STATUSES.indexOf(sessionStatus(id)) + 1) % STATUSES.length];
  state.sessions[id] = next;
  save();
  return next;
}

// --- Cases à cocher dans les documents ---
export const isChecked = (path, index) => Boolean(state.checks[path]?.[index]);

export function setChecked(path, index, value) {
  state.checks[path] ??= [];
  state.checks[path][index] = value;
  save();
}

// --- Sauvegarde / restauration manuelle (changer d'ordinateur, par exemple) ---
export const exportProgress = () => JSON.stringify(state, null, 2);

export function importProgress(json) {
  const data = JSON.parse(json); // lève une erreur si le fichier n'est pas du JSON
  if (typeof data !== 'object' || !data.sessions) throw new Error('Fichier de progression invalide');
  state = { sessions: {}, checks: {}, ...data };
  save();
}
