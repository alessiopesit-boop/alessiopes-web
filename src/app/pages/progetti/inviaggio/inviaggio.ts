import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../../core/reveal.directive';
import { Crumbs } from '../../../shared/crumbs/crumbs';

/** Screens of section 05: id = file `public/projects/inviaggio-<id>-dark|light.webp`. */
const SHOTS = [
  { id: 'urgente', title: 'Avviso urgente', who: 'Chi accompagna', text: 'Resta sullo schermo finché non si tocca "Ok, visto".', alt: 'Un avviso urgente della capogruppo a tutto lo schermo, con il pulsante Ok, visto.' },
  { id: 'appello', title: 'Appello', who: 'Chi accompagna', text: 'Un tocco sul nome, e si vede subito chi manca.', alt: "L'appello del ritrovo delle 15:15: cinque presenti su otto e i nomi di chi manca." },
  { id: 'biglietti', title: 'Biglietti', who: 'Chi viaggia', text: 'Tutti in un posto, anche senza rete.', alt: 'La pagina Biglietti: hotel, ingressi, treni e ristoranti in ordine di data.' },
  { id: 'allerte', title: 'Allerte', who: 'Tutti', text: 'Solo quelle che toccano le zone del viaggio.', alt: "La pagina Allerte: nessuna allerta oggi, un vulcano a livello 2 sull'itinerario e i terremoti degli ultimi giorni." },
  { id: 'kit', title: 'Kit', who: 'Chi viaggia', text: 'Cambio, frasi da mostrare e numeri utili.', alt: 'Il Kit: cambio euro yen e frasi in giapponese da mostrare al personale.' },
  { id: 'notifiche', title: 'Notifiche', who: 'Chi viaggia', text: 'Promemoria e avvisi, anche quelli persi.', alt: 'Le notifiche ricevute: il programma di domani, i biglietti e le scadenze.' },
];

@Component({
  selector: 'app-inviaggio',
  imports: [RevealDirective, Crumbs],
  templateUrl: './inviaggio.html',
})
export class InViaggio {
  readonly shots = SHOTS;
  /** Screen shown in the phone of section 05. */
  readonly shot = signal(0);
}
