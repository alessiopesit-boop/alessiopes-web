import { Component, ElementRef, afterNextRender, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

@Component({
  selector: 'app-general-services-2013',
  imports: [RouterLink, RevealDirective, Crumbs],
  templateUrl: './general-services-2013.html',
})
export class GeneralServices2013 {
  private readonly stats = viewChild.required<ElementRef<HTMLElement>>('stats');

  constructor() {
    // Count-up + icon draw when the stats come into view. The prerendered HTML keeps the final values.
    afterNextRender(() => {
      const root = this.stats().nativeElement;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
      const nums = Array.from(root.querySelectorAll<HTMLElement>('[data-count]')).map((el) => ({ el, final: el.textContent ?? '' }));
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        root.classList.add('gs-run');
        const start = performance.now();
        const tick = (now: number) => {
          const x = Math.min(1, (now - start) / 1400);
          const t = 1 - Math.pow(1 - x, 3);
          // Scale every number inside the label (e.g. "7-10" or "+1"), keeping the rest of the text.
          for (const n of nums) n.el.textContent = n.final.replace(/\d+/g, (d) => String(Math.round(+d * t)));
          if (x < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: 0.4 });
      io.observe(root);
    });
  }
}
