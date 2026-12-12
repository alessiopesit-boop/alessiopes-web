import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

@Component({
  selector: 'app-inviaggio',
  imports: [RevealDirective, Crumbs],
  templateUrl: './inviaggio.html',
})
export class InViaggio {
  private readonly pin = viewChild.required<ElementRef<HTMLElement>>('pin');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    const destroy = inject(DestroyRef);
    // Pinned gallery: while the section is stuck under the nav, the vertical page scroll moves the
    // screenshots sideways up to the last one, then the page goes on. The prerendered HTML (and
    // prefers-reduced-motion) keeps a plain horizontal strip.
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const pin = this.pin().nativeElement;
      const track = this.track().nativeElement;
      const inner = pin.firstElementChild as HTMLElement;
      let extra = 0;
      const move = () => {
        if (!extra) return;
        const top = parseFloat(getComputedStyle(inner).top) || 0;
        const p = Math.min(1, Math.max(0, (top - pin.getBoundingClientRect().top) / extra));
        track.style.transform = `translateX(${-p * extra}px)`;
      };
      const layout = () => {
        pin.classList.add('on');
        track.style.transform = '';
        extra = Math.max(0, track.scrollWidth - track.clientWidth);
        if (!extra) {
          pin.classList.remove('on');
          pin.style.height = '';
          return;
        }
        pin.style.height = inner.offsetHeight + extra + 'px';
        move();
      };
      let raf = 0;
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; move(); });
      };
      layout();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', layout);
      destroy.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', layout);
      });
    });
  }
}
