/**
 * Google Analytics 4, chargé après le reste de la page pour ne pas ralentir l'affichage.
 * Les composants envoient leurs événements avec :
 *   window.dispatchEvent(new CustomEvent('track', { detail: { name: 'cv_numerique' } }))
 * ou en posant data-track="nom" sur un lien.
 */
const GA_ID = 'G-Z8QS08ZWBQ';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: Gtag;
  }
}

export function initAnalytics(): void {
  // uniquement sur le site en ligne : ni en local, ni sur les aperçus de déploiement
  if (!/(^|\.)fouzi-dev\.fr$/.test(location.hostname)) return;
  if (navigator.doNotTrack === '1') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const load = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(script);
  };
  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000));
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });

  window.addEventListener('track', (event) => {
    const { name, ...params } = (event as CustomEvent<{ name: string }>).detail;
    window.gtag('event', name, params);
  });
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (link?.dataset.track) window.gtag('event', link.dataset.track);
  });
}
