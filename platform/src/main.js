// ---------------------------------------------------------------------------
// main.js : point d'entrée. Il gère la navigation et affiche les pages.
//
// Navigation par "hash" : l'adresse ressemble à .../#/planning.
// Changer ce qui suit le # ne recharge pas la page ; le navigateur déclenche
// l'événement "hashchange" et on redessine le contenu. Ça marche sur
// GitHub Pages sans configuration serveur.
// ---------------------------------------------------------------------------
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';

import { DOCS, PHASES, findDoc, docsOfPhase } from './content.js';
import { buildPlanning } from './planning.js';
import { renderMarkdown, countTasks } from './markdown.js';
import {
  STATUS_LABELS, sessionStatus, cycleSessionStatus, isChecked,
  exportProgress, importProgress,
} from './progress.js';

const main = document.querySelector('#main');
const planning = buildPlanning();
const allSessions = planning.flatMap((phase) => phase.sessions.map((s) => ({ ...s, phase })));

// Petite protection : les titres viennent de mes fichiers, mais on échappe
// quand même les caractères HTML pour ne jamais casser la page.
const esc = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const KIND_LABELS = { cours: 'Cours', tp: 'TP', exercice: 'Exercices', projet: 'Projet', note: 'Note', accueil: 'Accueil' };

// --- Calculs de progression ---------------------------------------------

// Pourcentage de séances validées dans une phase (0 à 1).
function phaseProgress(phase) {
  if (!phase || phase.sessions.length === 0) return 0;
  const done = phase.sessions.filter((s) => sessionStatus(s.id) === 'validee').length;
  return done / phase.sessions.length;
}

// La séance "du moment" : la première en cours, sinon la première à faire.
const currentSession = () =>
  allSessions.find((s) => sessionStatus(s.id) === 'en-cours') ??
  allSessions.find((s) => sessionStatus(s.id) === 'a-faire');

function tasksDone(doc) {
  const total = countTasks(doc.markdown);
  let done = 0;
  for (let i = 0; i < total; i++) if (isChecked(doc.path, i)) done++;
  return { done, total };
}

// --- Composants réutilisables ---------------------------------------------

// Une résistance dessinée en HTML : chaque anneau = une phase, et sa couleur
// "monte" au fur et à mesure que les séances de la phase sont validées.
function resistor() {
  const bands = PHASES.map((p) => {
    const plan = planning.find((ph) => ph.num === p.num);
    const pct = Math.round(phaseProgress(plan) * 100);
    const hasSessions = plan && plan.sessions.length > 0;
    return `
      <a class="band band-${p.color}" href="#/planning#phase-${p.num}" style="--fill:${pct}%"
         title="Phase ${p.num} : ${esc(p.title)}${hasSessions ? `, ${pct} % validé` : ''}">
        <span class="visually-hidden">Phase ${p.num}, ${pct} % validé</span>
      </a>`;
  }).join('');
  return `
    <div class="resistor" role="img" aria-label="Progression des 6 phases">
      <span class="lead"></span>
      <div class="resistor-body">${bands}</div>
      <span class="lead"></span>
    </div>`;
}

function docCard(doc) {
  const { done, total } = tasksDone(doc);
  return `
    <li>
      <a class="doc-link" href="#/doc/${doc.path}">
        <span class="doc-kind kind-${doc.kind}">${KIND_LABELS[doc.kind]}</span>
        <span class="doc-title">${esc(doc.title)}</span>
        ${total ? `<span class="doc-tasks">${done}/${total} cases</span>` : ''}
      </a>
    </li>`;
}

// --- Les pages ------------------------------------------------------------

function viewDashboard() {
  const now = currentSession();
  const validated = allSessions.filter((s) => sessionStatus(s.id) === 'validee').length;
  const toDo = DOCS.filter((d) => ['exercice', 'tp'].includes(d.kind) && !d.isTemplate);

  main.innerHTML = `
    <section class="hero">
      <p class="hero-kicker">Mon parcours ESP32, MicroPython et robotique</p>
      <h1>${now ? `${now.id} : ${esc(now.label)}` : 'Toutes les séances sont validées. Place aux projets !'}</h1>
      ${now ? `<p class="hero-sub">Phase ${now.phase.num}, ${esc(now.phase.title)}. Statut : <strong>${STATUS_LABELS[sessionStatus(now.id)]}</strong>.</p>` : ''}
      ${resistor()}
      <p class="resistor-legend">
        Chaque anneau est une phase, coloré selon le code des résistances (1 marron, 2 rouge, 3 orange, 4 jaune, 5 vert, 6 bleu).
        Il se remplit quand tu valides des séances.
        <strong>${validated} séance${validated > 1 ? 's' : ''} validée${validated > 1 ? 's' : ''} sur ${allSessions.length}</strong>.
      </p>
      <div class="hero-actions">
        <a class="button primary" href="#/planning">Ouvrir le planning</a>
        <a class="button" href="#/cours">Voir les cours</a>
      </div>
    </section>

    <section class="block">
      <h2>À pratiquer</h2>
      <ul class="doc-list">${toDo.map(docCard).join('') || '<li class="empty">Aucun exercice pour l’instant.</li>'}</ul>
    </section>

    <section class="block rule">
      <h2>La règle du jeu</h2>
      <p class="prose-short">Une notion est validée quand je sais expliquer mon circuit et mon code avec mes mots, pas seulement quand « ça marche ».</p>
    </section>`;
}

function viewPlanning() {
  const phasesHtml = planning.map((phase) => `
    <section class="phase" id="phase-${phase.num}" style="--phase: var(--c-${phase.color})">
      <header class="phase-head">
        <span class="phase-num">${phase.num}</span>
        <div>
          <h2>${esc(phase.title)}</h2>
          ${phase.duration ? `<p class="muted">${esc(phase.duration)}</p>` : ''}
        </div>
        ${phase.sessions.length ? `<span class="phase-pct">${Math.round(phaseProgress(phase) * 100)} %</span>` : ''}
      </header>
      ${phase.sessions.length ? `
        <ol class="sessions">
          ${phase.sessions.map((s) => `
            <li class="session status-${sessionStatus(s.id)}">
              <span class="session-id">${s.id}</span>
              <span class="session-label">${esc(s.label)}</span>
              <button class="status" data-session="${s.id}"
                      aria-label="Changer le statut de ${s.id}, actuellement ${STATUS_LABELS[sessionStatus(s.id)]}">
                ${STATUS_LABELS[sessionStatus(s.id)]}
              </button>
            </li>`).join('')}
        </ol>` : ''}
      ${phase.description.map((p) => `<p class="phase-desc">${esc(p.replace(/\*\*/g, ''))}</p>`).join('')}
    </section>`).join('');

  main.innerHTML = `
    <header class="page-head">
      <h1>Planning</h1>
      <p class="muted">Deux séances par semaine. Clique sur un statut pour le faire passer de « À faire » à « En cours » puis « Validée ».</p>
    </header>
    ${phasesHtml || '<p class="empty">Le fichier notes/programme-formation.md est introuvable.</p>'}
    <p class="muted"><a href="#/doc/notes/programme-formation.md">Lire le programme complet</a></p>`;

  // Si l'adresse contient #phase-3, on fait défiler jusqu'à la phase 3.
  const anchor = location.hash.split('#')[2];
  if (anchor) document.getElementById(anchor)?.scrollIntoView();
}

function viewCourses() {
  main.innerHTML = `
    <header class="page-head">
      <h1>Cours</h1>
      <p class="muted">Classés par phase. Un nouveau fichier .md dans le bon dossier apparaît ici automatiquement.</p>
    </header>
    ${PHASES.map((p) => {
      const docs = docsOfPhase(p);
      return `
        <section class="phase compact" style="--phase: var(--c-${p.color})">
          <header class="phase-head">
            <span class="phase-num">${p.num}</span>
            <h2>${esc(p.title)}</h2>
          </header>
          ${docs.length
            ? `<ul class="doc-list">${docs.map(docCard).join('')}</ul>`
            : `<p class="empty">Rien pour l’instant. Les cours arriveront dans <code>${p.folder}/</code>.</p>`}
        </section>`;
    }).join('')}`;
}

function viewPractice() {
  const groups = [
    ['Exercices', DOCS.filter((d) => d.kind === 'exercice')],
    ['Travaux pratiques', DOCS.filter((d) => d.kind === 'tp')],
    ['Notes et modèles', DOCS.filter((d) => d.kind === 'note' || d.isTemplate)],
  ];
  main.innerHTML = `
    <header class="page-head">
      <h1>Exercices et TP</h1>
      <p class="muted">Je réponds d’abord avec mes mots, les corrections viennent après.</p>
    </header>
    ${groups.map(([title, docs]) => `
      <section class="block">
        <h2>${title}</h2>
        <ul class="doc-list">${docs.map(docCard).join('') || '<li class="empty">Rien pour l’instant.</li>'}</ul>
      </section>`).join('')}`;
}

function viewDoc(path) {
  const doc = findDoc(path);
  if (!doc) return viewNotFound();
  const phaseColor = doc.phase ? `var(--c-${doc.phase.color})` : 'var(--accent)';
  main.innerHTML = `
    <nav class="crumbs" aria-label="Fil d’Ariane">
      <a href="#/${doc.kind === 'exercice' || doc.kind === 'tp' ? 'pratique' : 'cours'}">
        ${doc.phase ? `Phase ${doc.phase.num}, ${esc(doc.phase.title)}` : KIND_LABELS[doc.kind]}
      </a>
    </nav>
    <article class="prose" style="--phase: ${phaseColor}"></article>
    <p class="muted source">Fichier source : <code>${esc(doc.path)}</code></p>`;
  renderMarkdown(main.querySelector('.prose'), doc);
}

function viewSettings() {
  main.innerHTML = `
    <header class="page-head">
      <h1>Ma sauvegarde</h1>
      <p class="muted">Ta progression est enregistrée dans ce navigateur uniquement. Pour la retrouver sur un autre ordinateur, exporte-la puis importe le fichier.</p>
    </header>
    <div class="hero-actions">
      <button class="button primary" id="export">Exporter ma progression</button>
      <label class="button">Importer un fichier<input type="file" id="import" accept="application/json" hidden /></label>
    </div>
    <p id="settings-msg" role="status" class="muted"></p>`;

  main.querySelector('#export').addEventListener('click', () => {
    // On crée un fichier en mémoire (Blob) et on simule un clic sur un lien de téléchargement.
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: `progression-${new Date().toISOString().slice(0, 10)}.json`,
    });
    a.click();
    URL.revokeObjectURL(a.href);
  });

  main.querySelector('#import').addEventListener('change', async (event) => {
    const msg = main.querySelector('#settings-msg');
    try {
      importProgress(await event.target.files[0].text());
      msg.textContent = 'Progression importée.';
    } catch (error) {
      msg.textContent = `Import impossible : ${error.message}. Choisis un fichier exporté depuis cette page.`;
    }
  });
}

function viewNotFound() {
  main.innerHTML = `
    <header class="page-head">
      <h1>Page introuvable</h1>
      <p class="muted">Ce document n’existe pas ou a été renommé. <a href="#/cours">Retour aux cours</a>.</p>
    </header>`;
}

// --- Le routeur -----------------------------------------------------------

const NAV = [
  ['#/', 'Tableau de bord'],
  ['#/planning', 'Planning'],
  ['#/cours', 'Cours'],
  ['#/pratique', 'Exercices et TP'],
  ['#/sauvegarde', 'Ma sauvegarde'],
];

function route() {
  // "#/doc/esp32/tp01/README.md#phase-2" -> "doc/esp32/tp01/README.md"
  const path = decodeURIComponent(location.hash.slice(2).split('#')[0]);

  if (path === '') viewDashboard();
  else if (path === 'planning') viewPlanning();
  else if (path === 'cours') viewCourses();
  else if (path === 'pratique') viewPractice();
  else if (path === 'sauvegarde') viewSettings();
  else if (path.startsWith('doc/')) viewDoc(path.slice(4));
  else viewNotFound();

  // Met en évidence l'onglet actif dans le menu.
  const section = '#/' + path.split('/')[0];
  const docKind = path.startsWith('doc/') ? findDoc(path.slice(4))?.kind : null;
  const active = docKind ? (['exercice', 'tp'].includes(docKind) ? '#/pratique' : '#/cours') : section;
  for (const link of document.querySelectorAll('#nav a')) {
    link.toggleAttribute('aria-current', link.getAttribute('href') === active);
  }

  closeMenu();
  if (!location.hash.split('#')[2]) window.scrollTo(0, 0);
  main.focus({ preventScroll: true }); // pour les lecteurs d'écran et le clavier
}

// --- Menu mobile et thème -------------------------------------------------

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
nav.innerHTML = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});

const themeButton = document.querySelector('.theme-toggle');
function paintThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.textContent = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
}
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next); // on retient le choix
  paintThemeButton();
});
paintThemeButton();

// Un seul écouteur pour tous les boutons de statut du planning
// ("délégation d'événement" : on écoute <main>, puis on regarde ce qui a été cliqué).
main.addEventListener('click', (event) => {
  const button = event.target.closest('button.status');
  if (!button) return;
  const id = button.dataset.session;
  cycleSessionStatus(id);
  const scroll = window.scrollY;
  viewPlanning(); // on redessine la page avec le nouveau statut
  window.scrollTo(0, scroll);
  main.querySelector(`button[data-session="${id}"]`)?.focus(); // le clavier garde sa place
});

window.addEventListener('hashchange', route);
route();
