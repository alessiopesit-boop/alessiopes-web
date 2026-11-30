import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactService, waHref, waMsg } from '../../core/contact.service';
import { SERVICES, type ServiceId } from '../../core/services.data';

/**
 * CTA WhatsApp unica del sito. Il testo precompilato si costruisce da solo:
 * - `articleTitle` -> "ho letto l'articolo «…»"
 * - `service` -> "mi interessa: <nome dal registro SERVICES>"
 * - niente -> "ho visto il tuo sito (pagina: …)" dalla rotta corrente.
 * Ogni click manda un ping cookieless con pagina e `source` (posizione della CTA).
 *
 * variant="box": riquadro con titolo, testo, bottone WhatsApp e link secondario (`link`).
 * variant="btn": solo il bottone (classi in `btnClass`).
 */
@Component({
  selector: 'app-wa-cta',
  imports: [RouterLink],
  template: `
    @if (variant() === 'box') {
      <div class="wa-box">
        <div class="txt">
          <h3>{{ heading() }}</h3>
          <p>{{ text() }}</p>
        </div>
        <div class="acts">
          <a class="btn btn-wa" [href]="href()" target="_blank" rel="noopener" (click)="onClick()">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path [attr.d]="icon" /></svg>
            {{ label() }} <span class="arrow">→</span>
          </a>
          @if (linkRef(); as l) {
            <a class="wa-box-link mono" [routerLink]="l.path" [fragment]="l.fragment">{{ l.linkLabel }} <span class="arrow">→</span></a>
          }
        </div>
      </div>
    } @else {
      <a [class]="btnClass()" [href]="href()" target="_blank" rel="noopener" (click)="onClick()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path [attr.d]="icon" /></svg>
        {{ label() }} <span class="arrow">→</span>
      </a>
    }
  `,
})
export class WaCta {
  private readonly contact = inject(ContactService);

  readonly variant = input<'box' | 'btn'>('btn');
  readonly service = input<ServiceId>();
  readonly articleTitle = input<string>();
  readonly heading = input('Vuoi parlarne con me?');
  readonly text = input('Scrivimi su WhatsApp: ti rispondo io, senza impegno.');
  readonly label = input('Scrivimi su WhatsApp');
  readonly btnClass = input('btn btn-wa');
  /** Servizio a cui punta il link secondario del box. */
  readonly link = input<ServiceId>();
  /** Posizione della CTA, per il tracking (es. "servizi#verifica", "articolo-meta"). */
  readonly source = input('cta');

  readonly icon =
    'M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5s-.5-1.3-.7-1.7-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.6 4c2.1.7 2.1.5 2.5.5a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z';

  readonly href = computed(() => {
    const t = this.articleTitle();
    const s = this.service();
    return waHref(t ? waMsg.article(t) : s ? waMsg.service(SERVICES[s].name) : this.contact.pageMsg());
  });
  readonly linkRef = computed(() => {
    const l = this.link();
    return l ? SERVICES[l] : null;
  });

  onClick(): void {
    this.contact.trackWa(this.source());
  }
}
