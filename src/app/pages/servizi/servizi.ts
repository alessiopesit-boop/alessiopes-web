import { Component } from '@angular/core';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { WaCta } from '../../shared/wa-cta/wa-cta';
import { GOOGLE_ADS_OLTRE, P, annuoLabel, eur, prezzoLabel } from '../../core/prezzi';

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
}
