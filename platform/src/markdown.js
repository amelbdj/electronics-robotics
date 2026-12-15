// ---------------------------------------------------------------------------
// markdown.js : transformer un fichier Markdown en HTML affichable.
// La conversion est faite par la bibliothèque "marked" ; on corrige ensuite
// deux choses pour que le site soit pratique :
//   1. les liens entre fichiers .md deviennent des liens internes au site ;
//   2. les cases "- [ ]" deviennent cochables et sont sauvegardées.
// ---------------------------------------------------------------------------
import { marked } from 'marked';
import { isChecked, setChecked } from './progress.js';

// gfm = "GitHub Flavored Markdown" : tableaux, cases à cocher, etc.
marked.setOptions({ gfm: true });

// Résout un lien relatif : depuis "fundamentals/01-cours.md",
// "../exercises/01-loi-ohm.md" donne "exercises/01-loi-ohm.md".
function resolvePath(fromPath, href) {
  const parts = fromPath.split('/').slice(0, -1); // dossier du fichier courant
  for (const piece of href.split('/')) {
    if (piece === '..') parts.pop();
    else if (piece !== '.' && piece !== '') parts.push(piece);
  }
  return parts.join('/');
}

// Rend le Markdown d'un document dans l'élément "container".
export function renderMarkdown(container, doc) {
  // innerHTML est acceptable ici car le Markdown vient uniquement de MES fichiers.
  // Si le site affichait du texte écrit par d'autres, il faudrait le "nettoyer" (ex. DOMPurify).
  container.innerHTML = marked.parse(doc.markdown);

  // 1. Les liens
  for (const link of container.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    if (/^https?:\/\//.test(href)) {
      // Lien externe (doc Wokwi, MicroPython...) : nouvel onglet.
      link.target = '_blank';
      link.rel = 'noopener';
    } else if (href.endsWith('.md')) {
      link.setAttribute('href', `#/doc/${resolvePath(doc.path, href)}`);
    } else if (!href.startsWith('#')) {
      // Lien vers un dossier ou un fichier non affiché : on renvoie vers la liste des cours.
      link.setAttribute('href', '#/cours');
    }
  }

  // 2. Les cases à cocher : chaque case est repérée par sa position (0, 1, 2...).
  container.querySelectorAll('input[type="checkbox"]').forEach((box, index) => {
    box.disabled = false;
    box.checked = isChecked(doc.path, index);
    box.closest('li')?.classList.add('task');
    box.addEventListener('change', () => setChecked(doc.path, index, box.checked));
  });

  // Les grands tableaux défilent horizontalement sur mobile au lieu de déborder.
  for (const table of container.querySelectorAll('table')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    table.replaceWith(wrapper);
    wrapper.append(table);
  }
}

// Compte les cases d'un document (pour la progression).
export const countTasks = (markdown) => (markdown.match(/^\s*[-*] \[[ xX]\]/gm) ?? []).length;
