import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { WaCta } from '../../shared/wa-cta/wa-cta';

@Component({
  selector: 'app-servizi',
  imports: [RouterLink, RevealDirective, WaCta],
  templateUrl: './servizi.html',
})
export class Servizi {}
