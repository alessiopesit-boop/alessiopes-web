import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

const NAV = 72;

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
    // Gallery of screenshots. Pinned: while the section is stuck (centred under the nav), the
    // vertical page scroll moves the screenshots sideways up to the last one, then the page goes
    // on. With prefers-reduced-motion (and in the prerendered HTML) it stays a horizontal strip.
    // Both ways, dragging with the mouse moves it left and right.
    afterNextRender(() => {
      const pin = this.pin().nativeElement;
      const track = this.track().nativeElement;
      const inner = pin.firstElementChild as HTMLElement;
      const pinned = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      let extra = 0;
      let top = NAV;
      const move = () => {
        if (!extra) return;
        const p = Math.min(1, Math.max(0, (top - pin.getBoundingClientRect().top) / extra));
        track.style.transform = `translateX(${-p * extra}px)`;
      };
      const layout = () => {
        if (!pinned) return;
        pin.classList.add('on');
        track.style.transform = '';
        extra = Math.max(0, track.scrollWidth - track.clientWidth);
        if (!extra) {
          pin.classList.remove('on');
          pin.style.height = '';
          return;
        }
        top = Math.max(NAV, Math.round((innerHeight + NAV - inner.offsetHeight) / 2));
        inner.style.top = top + 'px';
        pin.style.height = inner.offsetHeight + extra + 'px';
        move();
      };
      let raf = 0;
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; move(); });
      };

      // Drag and swipe: pinned, it scrolls the page by the same amount (so the sideways position
      // follows); not pinned, it scrolls the strip.
      let dragX: number | null = null;
      const down = (e: PointerEvent) => {
        // Mouse: always. Touch and pen: only when pinned (touch-action: pan-y leaves the vertical
        // scroll to the browser and hands us the sideways swipe); otherwise the strip scrolls natively.
        if (e.pointerType === 'mouse' ? e.button !== 0 : !pin.classList.contains('on')) return;
        dragX = e.clientX;
        track.classList.add('drag');
        track.setPointerCapture(e.pointerId);
      };
      const drag = (e: PointerEvent) => {
        if (dragX === null) return;
        const dx = e.clientX - dragX;
        dragX = e.clientX;
        if (pin.classList.contains('on')) scrollBy({ top: -dx, behavior: 'instant' });
        else track.scrollLeft -= dx;
      };
      const up = () => {
        dragX = null;
        track.classList.remove('drag');
      };
      track.addEventListener('pointerdown', down);
      track.addEventListener('pointermove', drag);
      track.addEventListener('pointerup', up);
      track.addEventListener('pointercancel', up);
      track.addEventListener('dragstart', (e) => e.preventDefault());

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
