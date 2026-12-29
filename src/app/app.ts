import { Component, afterNextRender, computed, inject, DOCUMENT } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav/nav';
import { Footer } from './shared/footer/footer';
import { CookieBanner } from './shared/cookie-banner/cookie-banner';
import { PageLoader } from './shared/page-loader/page-loader';
import { SeoService } from './core/seo.service';
import { TrackService } from './core/track.service';
import { ContactService, waHref } from './core/contact.service';
import { initFaqAnimation } from './core/faq-anim';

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
    // Anchor links (routerLink + fragment) scroll via window.scrollTo, which ignores CSS scroll-padding:
    // offset by the fixed nav height, plus the reveal shift if the target has not animated in yet.
    const doc = inject(DOCUMENT);
    afterNextRender(() => initFaqAnimation(doc));
    inject(ViewportScroller).setOffset(() => {
      const navH = (doc.getElementById('nav')?.getBoundingClientRect().bottom ?? 72) + 16;
      const id = decodeURIComponent(doc.location.hash.slice(1));
      const pending = id ? doc.getElementById(id)?.closest<HTMLElement>('.reveal:not(.in)') : null;
      const shift = pending ? new DOMMatrixReadOnly(getComputedStyle(pending).transform).m42 : 0;
      return [0, navH + shift];
    });
  }
}
