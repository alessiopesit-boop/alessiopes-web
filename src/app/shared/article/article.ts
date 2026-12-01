import { Component, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { RouterLink } from '@angular/router';
import { ARTICLE_BY_SLUG, ARTICLES, type Article, type ArticleCta } from '../../core/blog.data';
import { ContactService, waHref, waMsg } from '../../core/contact.service';
import { WaCta } from '../wa-cta/wa-cta';

const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

/**
 * Layout condiviso di un articolo/guida. Ogni pagina-articolo lo usa come
 * <app-article slug="..."> e proietta dentro il contenuto `.prose`.
 *
 * Header, box autore, correlate e CTA sono qui. Indice (TOC), tempo di lettura
 * e barra di avanzamento si generano DA SOLI lato browser (afterNextRender),
 * leggendo gli <h2>/<h3> del contenuto proiettato: in prerender restano vuoti
 * e si riempiono all'hydration (sono un'aggiunta, non rompono nulla).
 */
@Component({
  selector: 'app-article',
  imports: [Crumbs, RouterLink, WaCta],
  templateUrl: './article.html',
})
export class ArticleComponent {
  readonly slug = input.required<string>();
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly contact = inject(ContactService);

  get article(): Article {
    return ARTICLE_BY_SLUG[this.slug()];
  }
  /** CTA del box a metà articolo: testo proprio dal registro, altrimenti il default. */
  get cta(): Required<Pick<ArticleCta, 'heading' | 'text'>> & ArticleCta {
    const c = this.article.cta ?? {};
    return {
      service: c.service,
      heading: c.heading ?? 'Vuoi parlarne con me?',
      text: c.text ?? 'Scrivimi su WhatsApp: ti rispondo io, senza impegno.',
    };
  }
  /** CTA del box finale: `cta.end` dal registro, altrimenti testo standard e stesso servizio del box a metà. */
  get ctaEnd(): { service?: ArticleCta['service']; heading: string; text: string } {
    const c = this.article.cta ?? {};
    return {
      service: c.end?.service ?? c.service,
      heading: c.end?.heading ?? 'Ti è stata utile questa guida?',
      text: c.end?.text ?? 'Scrivimi su WhatsApp e raccontami il tuo caso: ti dico cosa farei io, senza impegno.',
    };
  }
  get authorWa(): string {
    return waHref(waMsg.article(this.article.title));
  }
  trackWa(source: string): void {
    this.contact.trackWa(source);
  }
  /** "30 novembre 2026" se l'articolo e' stato rivisto dopo la pubblicazione, altrimenti vuoto. */
  get modLabel(): string {
    const { datePublished, dateModified } = this.article;
    if (!dateModified || dateModified <= datePublished) return '';
    const [y, m, d] = dateModified.split('-').map(Number);
    return d + ' ' + MONTHS[m - 1] + ' ' + y;
  }
  get related(): Article[] {
    return ARTICLES.filter((a) => a.slug !== this.slug()).slice(0, 3);
  }

  constructor() {
    afterNextRender(() => {
      const root = this.host.nativeElement as HTMLElement;
      const prose = root.querySelector('.prose');
      if (!prose) return;

      // Tempo di lettura (~200 parole/min)
      const words = (prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
      const min = Math.max(1, Math.round(words / 200));
      root.querySelectorAll('[data-reading-time]').forEach((el) => {
        el.textContent = min + ' min di lettura';
      });

      // Indice automatico dagli h2/h3
      const headings = Array.from(prose.querySelectorAll(':scope > h2, :scope > h3')) as HTMLElement[];
      const tocList = root.querySelector('[data-toc]');
      if (tocList && headings.length) {
        const used = new Set<string>();
        headings.forEach((h) => {
          // Etichetta senza il numerino di sezione (lo span .num).
          const labelEl = h.cloneNode(true) as HTMLElement;
          labelEl.querySelector('.num')?.remove();
          const label = (labelEl.textContent || '').trim();
          if (!h.id) {
            const base =
              label
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .trim()
                .replace(/\s+/g, '-') || 'sezione';
            let id = base;
            let n = 2;
            while (used.has(id)) id = base + '-' + n++;
            used.add(id);
            h.id = id;
          }
          const li = document.createElement('li');
          if (h.tagName === 'H3') li.className = 'sub';
          const a = document.createElement('a');
          a.href = '#' + h.id;
          const num = (h.querySelector('.num')?.textContent || '').trim();
          if (num) {
            const ns = document.createElement('span');
            ns.className = 'toc-num';
            ns.textContent = num;
            a.appendChild(ns);
          }
          a.appendChild(document.createTextNode(label));
          a.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', '#' + h.id);
          });
          li.appendChild(a);
          tocList.appendChild(li);
        });
      }

      // Box WhatsApp a metà: prima dell'h2 marcato `data-cta-before`, se l'articolo lo fissa;
      // altrimenti prima dell'h2 (di primo livello, quindi mai dentro un elenco) più vicino
      // al 50% del testo. Esclusa la prima sezione e le FAQ finali.
      const mid = root.querySelector('[data-wa-mid]') as HTMLElement | null;
      const fixed = prose.querySelector(':scope > h2[data-cta-before]');
      if (mid && fixed) {
        prose.insertBefore(mid, fixed);
        mid.hidden = false;
      } else if (mid) {
        const total = (prose.textContent || '').length;
        const h2s = (Array.from(prose.querySelectorAll(':scope > h2')) as HTMLElement[]).filter(
          (h, i) => i > 0 && !/domande frequenti/i.test(h.textContent || ''),
        );
        let best: HTMLElement | null = null;
        let bestDist = Infinity;
        for (const h of h2s) {
          const range = document.createRange();
          range.setStart(prose, 0);
          range.setEndBefore(h);
          const dist = Math.abs(range.toString().length / total - 0.5);
          if (dist < bestDist) {
            bestDist = dist;
            best = h;
          }
        }
        if (best) {
          prose.insertBefore(mid, best);
          mid.hidden = false;
        }
      }

      // Barra di avanzamento lettura
      const bar = root.querySelector('.read-progress') as HTMLElement | null;
      if (bar) {
        const onScroll = () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
          bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
      }
    });
  }
}
