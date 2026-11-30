import { Injectable, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import type { Article } from './blog.data';
import { TrackService } from './track.service';

/** Numero WhatsApp (prefisso internazionale, senza +). Unica fonte per tutti i link wa.me. */
export const WHATSAPP = '393897979420';

/** Link wa.me con testo precompilato, codificato (accenti, virgolette, « »). */
export function waHref(text: string): string {
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
}

/** Messaggi precompilati: dicono da dove arriva il contatto. */
export const waMsg = {
  article: (title: string) => `Ciao Alessio, ho letto l'articolo «${title}» e vorrei parlarti di…`,
  service: (name: string) => `Ciao Alessio, mi interessa: ${name}…`,
  page: (name: string) => `Ciao Alessio, ho visto il tuo sito (pagina: ${name})…`,
};

/**
 * Contesto della pagina corrente per i link WhatsApp "generici" (FAB, footer,
 * contatti, box autore): negli articoli usa il titolo dell'articolo, altrove il
 * `data.pageName` della rotta. Si aggiorna a ogni navigazione, anche in prerender.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly track = inject(TrackService);

  readonly pageMsg = signal(waMsg.page('home'));

  init(): void {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let r = this.route;
      while (r.firstChild) r = r.firstChild;
      const data = r.snapshot.data;
      const article = data['article'] as Article | undefined;
      this.pageMsg.set(article ? waMsg.article(article.title) : waMsg.page((data['pageName'] as string) || 'home'));
    });
  }

  /** Registra il click su un link WhatsApp (ping cookieless, solo browser). */
  trackWa(source: string): void {
    this.track.event('wa', source);
  }
}
