import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactService, waHref } from '../../core/contact.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  readonly year = new Date().getFullYear();
  readonly contact = inject(ContactService);
  readonly waHref = computed(() => waHref(this.contact.pageMsg()));
}
