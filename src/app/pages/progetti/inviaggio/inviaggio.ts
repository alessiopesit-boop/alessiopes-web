import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

/** Screens of section 05: id = file `public/projects/inviaggio-<id>-dark|light.webp`, icon = SVG path (24x24, stroke). */
const SHOTS = [
  { id: 'urgente', title: 'Avviso urgente', tab: 'Urgente', who: 'Chi accompagna', icon: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4', text: 'Resta sullo schermo finché non si tocca "Ok, visto". Chi scrive vede chi l\'ha letto.', alt: 'Un avviso urgente della capogruppo a tutto lo schermo, con il pulsante Ok, visto.' },
  { id: 'appello', title: 'Appello', who: 'Chi accompagna', icon: 'M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9', text: 'Un tocco sul nome di chi è arrivato, e si vede subito chi manca.', alt: "L'appello del ritrovo delle 15:15: cinque presenti su otto e i nomi di chi manca." },
  { id: 'biglietti', title: 'Biglietti', who: 'Chi viaggia', icon: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5zM14 5v14', text: 'Hotel, treni, ingressi e ristoranti in un posto solo, anche senza rete.', alt: 'La pagina Biglietti: hotel, ingressi, treni e ristoranti in ordine di data.' },
  { id: 'allerte', title: 'Allerte', who: 'Tutti', icon: 'M12 3 2.5 20h19zM12 10v4.5M12 17.5v.01', text: "Terremoti, tifoni e vulcani dalle fonti ufficiali, solo per le zone dell'itinerario.", alt: "La pagina Allerte: nessuna allerta oggi, un vulcano a livello 2 sull'itinerario e i terremoti degli ultimi giorni." },
  { id: 'kit', title: 'Kit', who: 'Chi viaggia', icon: 'M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16', text: 'Cambio, frasi da mostrare al personale e numeri utili, sempre a portata.', alt: 'Il Kit: cambio euro yen e frasi in giapponese da mostrare al personale.' },
  { id: 'notifiche', title: 'Notifiche', who: 'Chi viaggia', icon: 'M4 13l2.5-8h11L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 13h4.5l1 2h5l1-2H20', text: 'Promemoria, avvisi e programma di domani: anche quelli persi restano qui.', alt: 'Le notifiche ricevute: il programma di domani, i biglietti e le scadenze.' },
];

/** Autoplay step of section 05, in ms (matches the `ivBar` animation in styles.css). */
const STEP = 6000;

@Component({
  selector: 'app-inviaggio',
  imports: [RevealDirective, Crumbs],
  templateUrl: './inviaggio.html',
})
export class InViaggio {
  readonly shots = SHOTS;
  /** Screen shown in the phone of section 05. */
  readonly shot = signal(0);
  readonly shotNum = computed(() => String(this.shot() + 1).padStart(2, '0'));
  /** Autoplay on: section visible, no user choice yet, no reduced motion. */
  readonly auto = signal(false);
  private manual = false;

  constructor() {
    const host = inject(ElementRef).nativeElement as HTMLElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const box = host.querySelector('.iv-show');
      if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let timer = 0;
      const io = new IntersectionObserver(([e]) => {
        clearInterval(timer);
        const on = e.isIntersecting && !this.manual;
        this.auto.set(on);
        if (on) timer = window.setInterval(() => this.shot.update((i) => (i + 1) % SHOTS.length), STEP);
      }, { threshold: 0.4 });
      io.observe(box);
      destroy.onDestroy(() => { io.disconnect(); clearInterval(timer); });
      this.stopAuto = () => { this.manual = true; this.auto.set(false); clearInterval(timer); io.disconnect(); };
    });
  }

  private stopAuto = () => { this.manual = true; };

  pick(i: number) {
    this.stopAuto();
    this.shot.set(i);
  }

  step(d: number) {
    this.stopAuto();
    this.shot.update((i) => (i + d + SHOTS.length) % SHOTS.length);
  }
}
