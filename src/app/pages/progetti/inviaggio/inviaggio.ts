import { Component } from '@angular/core';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

@Component({
  selector: 'app-inviaggio',
  imports: [RevealDirective, Crumbs],
  templateUrl: './inviaggio.html',
})
export class InViaggio {}
