import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Endpoint del Cloudflare Worker che riceve il ping e notifica su Telegram.
 * Vuoto = tracking disattivato (no-op). Vedi A:\dev\_business\tracking-cloudflare-worker.md.
 */
const TRACK_ENDPOINT = 'https://ap-track.alessio-pes-it.workers.dev';

/**
 * Tracking cookieless, verso il Cloudflare Worker che notifica su Telegram.
 * - `init()`: link di campagna personalizzati (es. alessiopes.it/?c=admirabilia): al caricamento
 *   manda un ping "chi ha aperto", poi ripulisce l'URL dal parametro. Se manca ?c non fa nulla.
 * - `event()`: click su una CTA (es. WhatsApp), con pagina di provenienza e posizione.
 * Nessun cookie, nessuna profilazione, nessun dato personale. Solo lato browser.
 */
@Injectable({ providedIn: 'root' })
export class TrackService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  init(): void {
    if (!this.isBrowser || !TRACK_ENDPOINT) return;

    let id: string | null = null;
    try {
      id = new URLSearchParams(window.location.search).get('c');
    } catch {
      return;
    }
    if (!id) return;
    id = id.slice(0, 60);

    try {
      new Image().src = `${TRACK_ENDPOINT}?c=${encodeURIComponent(id)}&s=sito&t=${Date.now()}`;
    } catch {
      /* fire-and-forget: se fallisce, pazienza */
    }

    // Rimuove il parametro di tracking dall'URL, senza ricaricare la pagina.
    try {
      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname + window.location.hash,
      );
    } catch {
      /* ignore */
    }
  }

  /** Ping di un evento (es. 'wa' = click WhatsApp) con pagina e posizione della CTA. */
  event(name: string, source: string): void {
    if (!this.isBrowser || !TRACK_ENDPOINT) return;
    try {
      const p = window.location.pathname.slice(0, 120);
      new Image().src =
        `${TRACK_ENDPOINT}?e=${encodeURIComponent(name)}&p=${encodeURIComponent(p)}&src=${encodeURIComponent(source.slice(0, 60))}&s=sito&t=${Date.now()}`;
    } catch {
      /* fire-and-forget */
    }
  }
}
