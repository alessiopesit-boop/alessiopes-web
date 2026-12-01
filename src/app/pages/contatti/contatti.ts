import { Component, computed, inject } from '@angular/core';
import { Crumbs } from '../../shared/crumbs/crumbs';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { ContactService, waHref } from '../../core/contact.service';

@Component({
  selector: 'app-contatti',
  imports: [Crumbs, RouterLink, RevealDirective],
  templateUrl: './contatti.html',
})
export class Contatti {
  readonly contact = inject(ContactService);
  readonly waHref = computed(() => waHref(this.contact.pageMsg()));
}
