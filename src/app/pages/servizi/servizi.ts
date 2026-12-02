import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { WaCta } from '../../shared/wa-cta/wa-cta';
import { GOOGLE_ADS_OLTRE, P, annuoLabel, eur, prezzoLabel } from '../../core/prezzi';

// Services shown as collapsible rows in "Parti da qui": a link to their anchor opens the row.
const ROWS = ['verifica', 'accessibilita', 'prototipo', 'interventi'];

@Component({
  selector: 'app-servizi',
  imports: [Crumbs, RouterLink, RevealDirective, WaCta],
  templateUrl: './servizi.html',
})
export class Servizi {
  // Prezzi: unica fonte in core/prezzi.ts.
  readonly P = P;
  readonly ADS = GOOGLE_ADS_OLTRE;
  readonly eur = eur;
  readonly prezzoLabel = prezzoLabel;
  readonly annuoLabel = annuoLabel;

  // One row open at a time; opening another closes the current one.
  readonly open = signal<string | null>(null);

  constructor() {
    inject(ActivatedRoute)
      .fragment.pipe(takeUntilDestroyed())
      .subscribe((f) => {
        if (f && ROWS.includes(f)) this.open.set(f);
      });
  }

  isOpen(id: string): boolean {
    return this.open() === id;
  }

  toggle(id: string): void {
    this.open.update((cur) => (cur === id ? null : id));
  }
}
