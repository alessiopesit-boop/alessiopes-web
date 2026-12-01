import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Breadcrumb unico del sito: un livello sopra (con freccia "torna indietro") e la pagina attuale.
 * Va in cima a `.page-head .inner` / `.art-head .inner`, prima del kicker.
 * Uso: <app-crumbs current="Servizi e prezzi" /> (genitore di default: Home)
 *      <app-crumbs parent="Guide" parentLink="/blog" [current]="article.crumb" />
 */
@Component({
  selector: 'app-crumbs',
  imports: [RouterLink],
  template: `
    <ol class="crumbs" aria-label="Percorso">
      <li>
        <a [routerLink]="parentLink()">
          <svg class="ar" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          {{ parent() }}
        </a>
      </li>
      <li class="sep" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </li>
      <li class="cur" aria-current="page">{{ current() }}</li>
    </ol>
  `,
})
export class Crumbs {
  readonly parent = input('Home');
  readonly parentLink = input('/');
  readonly current = input.required<string>();
}
