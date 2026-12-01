import { Component } from '@angular/core';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-chi-sono',
  imports: [Crumbs, RouterLink, RevealDirective],
  templateUrl: './chi-sono.html',
})
export class ChiSono {}
