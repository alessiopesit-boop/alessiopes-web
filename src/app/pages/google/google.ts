import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { WaCta } from '../../shared/wa-cta/wa-cta';

@Component({
  selector: 'app-google',
  imports: [RouterLink, RevealDirective, WaCta],
  templateUrl: './google.html',
})
export class Google {}
