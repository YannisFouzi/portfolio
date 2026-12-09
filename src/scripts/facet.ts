/**
 * Bascule entre les deux facettes de la page (numérique / événementiel), sans rechargement.
 * - La facette affichée est portée par l'attribut data-facet de <html> ; le CSS masque l'autre.
 * - Un lien interne vers une section de l'autre facette bascule d'abord, puis défile.
 * - La barre de navigation indique la section en cours de lecture.
 */
type Facet = 'numerique' | 'evenementiel';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function currentFacet(): Facet {
  return root.dataset.facet === 'evenementiel' ? 'evenementiel' : 'numerique';
}

function facetOf(element: Element | null): Facet | null {
  const panel = element?.closest<HTMLElement>('[data-panel]');
  return panel ? (panel.dataset.panel as Facet) : null;
}

function setFacet(facet: Facet): void {
  root.dataset.facet = facet;
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-facet-set][aria-pressed]')) {
    button.setAttribute('aria-pressed', String(button.dataset.facetSet === facet));
  }
}

function scrollToElement(element: Element): void {
  element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

function flash(element: Element): void {
  element.classList.remove('is-flash');
  // relance l'animation si elle vient d'être jouée
  void (element as HTMLElement).offsetWidth;
  element.classList.add('is-flash');
}

export function initFacets(): void {
  setFacet(currentFacet());

  // boutons de bascule (en-tête et barre de navigation)
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-facet-set]')) {
    button.addEventListener('click', () => {
      const facet = button.dataset.facetSet as Facet;
      setFacet(facet);
      history.replaceState(null, '', `#${facet}`);
      // depuis la barre ou le bas de page, on ramène le lecteur sur les deux boutons de choix
      const choice = document.getElementById('choix');
      if (choice && button.dataset.from === 'nav') scrollToElement(choice);
    });
  }

  // liens internes : bascule si la cible est dans l'autre facette
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent(link.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    const facet = facetOf(target);
    if (facet && facet !== currentFacet()) setFacet(facet);
    history.pushState(null, '', `#${id}`);
    scrollToElement(target);
    if (id === 'contact') flash(target.querySelector('.panel') ?? target);
    else if (target.matches('article')) flash(target);
  });

  // arrivée directe ou retour arrière sur une ancre
  const syncWithHash = (scroll: boolean, fromHistory = false) => {
    const id = decodeURIComponent(location.hash.slice(1));
    // #numerique et #evenementiel désignent la facette elle-même, pas une section
    if (id === 'numerique' || id === 'evenementiel') {
      setFacet(id);
      const choice = document.getElementById('choix');
      if (scroll && fromHistory && choice) scrollToElement(choice);
      return;
    }
    const target = id ? document.getElementById(id) : null;
    const facet = facetOf(target);
    if (facet) setFacet(facet);
    if (scroll && target) scrollToElement(target);
  };
  syncWithHash(Boolean(location.hash));
  // les polices et les images peuvent encore décaler la page : on se recale une fois tout chargé
  if (location.hash && document.readyState !== 'complete') {
    const landing = location.hash;
    window.addEventListener(
      'load',
      () => {
        const target = location.hash === landing ? document.getElementById(decodeURIComponent(landing.slice(1))) : null;
        target?.scrollIntoView({ behavior: 'auto', block: 'start' });
      },
      { once: true },
    );
  }
  window.addEventListener('popstate', () => syncWithHash(true, true));

  // section en cours de lecture dans la barre de navigation
  // menu des sections sur téléphone
  const pill = document.querySelector<HTMLElement>('.topbar__pill');
  const menu = document.querySelector<HTMLButtonElement>('[data-menu]');
  const setMenu = (open: boolean) => {
    if (!pill || !menu) return;
    pill.toggleAttribute('data-open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu?.addEventListener('click', () => setMenu(!pill?.hasAttribute('data-open')));
  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    // un clic sur un lien, sur la bascule ou hors de la barre referme le menu
    if (!target?.closest('[data-menu]')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-spy]')];
  const byId = new Map(links.map((link) => [link.hash.slice(1), link]));
  const visible = new Set<string>();
  const update = () => {
    // la dernière section entamée l'emporte ; en bas de page, c'est le contact
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const active = atBottom && byId.has('contact') ? 'contact' : [...byId.keys()].filter((id) => visible.has(id)).pop();
    for (const [id, link] of byId) {
      link.setAttribute('aria-current', String(id === active));
    }
  };
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      update();
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  // le bas de page ne déclenche aucune intersection : on le détecte à la fin du défilement
  let pending = 0;
  window.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(pending);
      pending = window.setTimeout(update, 120);
    },
    { passive: true },
  );
  for (const id of byId.keys()) {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  }
}

/** Visionneuse : agrandit une capture d'écran au clic. */
export function initZoom(): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-lightbox]');
  const image = dialog?.querySelector('img');
  if (!dialog || !image || typeof dialog.showModal !== 'function') return;

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-zoom]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.dataset.zoomAlt ?? '';
    dialog.showModal();
  });
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => image.removeAttribute('src'));
}
