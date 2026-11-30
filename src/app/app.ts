import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav/nav';
import { Footer } from './shared/footer/footer';
import { CookieBanner } from './shared/cookie-banner/cookie-banner';
import { PageLoader } from './shared/page-loader/page-loader';
import { SeoService } from './core/seo.service';
import { TrackService } from './core/track.service';
import { ContactService, waHref } from './core/contact.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Footer, CookieBanner, PageLoader],
  templateUrl: './app.html',
})
export class App {
  readonly contact = inject(ContactService);
  readonly waHref = computed(() => waHref(this.contact.pageMsg()));

  constructor() {
    inject(SeoService).init();
    inject(TrackService).init();
    this.contact.init();
  }
}
