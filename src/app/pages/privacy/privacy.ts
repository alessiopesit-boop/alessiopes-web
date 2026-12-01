import { Component } from '@angular/core';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-privacy',
  imports: [Crumbs, RevealDirective],
  templateUrl: './privacy.html',
})
export class Privacy {}
