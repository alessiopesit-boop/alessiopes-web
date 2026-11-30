import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RevealDirective } from '../../core/reveal.directive';
import { ContactService, waHref } from '../../core/contact.service';

// Email usata dal configuratore (il numero WhatsApp sta in ContactService).
const EMAIL = 'ciao@alessiopes.it';

type TypeVal =
  | 'verifica'
  | 'prototipo'
  | 'interventi'
  | 'wordpress'
  | 'vetrina'
  | 'gestione'
  | 'negozio'
  | 'ecommerce'
  | 'ecommerce-completo'
  | 'software'
  | 'app';

interface TypeOpt {
  val: TypeVal;
  /** Gruppo del listino /servizi: "Parti da qui", "Siti e negozi", "Software su misura". */
  group: string;
  base: number;
  label: string;
  short: string;
  px: string;
  /** Costo annuo indicativo di terzi (hosting/server a nome del cliente). 0 = vedi annualNote. */
  annual: number;
  annualLabel?: string;
  /** Testo ricorrente al posto della cifra (es. abbonamento Shopify, server "in base all'uso"). */
  annualNote?: string;
  /** Canone di manutenzione dopo i 3 mesi inclusi. 0 = nessun canone. */
  maint: number;
  /** Sito o negozio: mostra pagine e funzioni extra. */
  site?: boolean;
  /** Fino a 5 pagine incluse, +90€ per pagina oltre. */
  pages?: boolean;
}
interface AddonOpt {
  val: string;
  price: number;
  short: string;
  px: string;
}
interface GoogleOpt {
  setup: number;
  mo: number;
  label: string;
  short: string;
  px: string;
  budget?: string;
}
interface MaintOpt {
  maint: boolean;
  label: string;
  short: string;
}
interface SimpleOpt {
  label: string;
  short: string;
}


@Component({
  selector: 'app-preventivo',
  imports: [RevealDirective],
  templateUrl: './preventivo.html',
})
export class Preventivo {
  readonly types: TypeOpt[] = [
    { val: 'verifica', group: 'Parti da qui', base: 190, label: 'Verifica strumenti digitali e AI', short: 'Verifica strumenti e AI', px: '190€', annual: 0, maint: 0 },
    { val: 'prototipo', group: 'Parti da qui', base: 900, label: 'Da prototipo AI a strumento affidabile', short: 'Prototipo AI', px: 'da 900€', annual: 0, annualNote: "server e servizi a tuo nome, in base all'uso", maint: 0 },
    { val: 'interventi', group: 'Parti da qui', base: 150, label: 'Interventi su un sito che hai già', short: 'Interventi sul tuo sito', px: '150€ · 3 ore', annual: 0, maint: 0 },
    { val: 'wordpress', group: 'Siti e negozi', base: 590, label: 'Sito WordPress essenziale', short: 'Sito WordPress', px: 'da 590€', annual: 90, annualLabel: 'hosting', maint: 25, site: true },
    { val: 'vetrina', group: 'Siti e negozi', base: 890, label: 'Sito vetrina su misura', short: 'Sito vetrina su misura', px: 'da 890€', annual: 90, annualLabel: 'dominio + hosting', maint: 15, site: true, pages: true },
    { val: 'gestione', group: 'Siti e negozi', base: 2400, label: 'Sito con area riservata', short: 'Sito con area riservata', px: 'da 2.400€', annual: 180, annualLabel: 'server + hosting', maint: 39, site: true },
    { val: 'negozio', group: 'Siti e negozi', base: 1490, label: 'Negozio su Shopify o WooCommerce', short: 'Negozio Shopify / Woo', px: 'da 1.490€', annual: 0, annualNote: 'abbonamento Shopify (lo paghi tu a Shopify) oppure hosting WooCommerce <b>~120€/anno</b> a tuo nome', maint: 39, site: true },
    { val: 'ecommerce', group: 'Siti e negozi', base: 2900, label: 'E-commerce headless (sul tuo gestionale)', short: 'E-commerce headless', px: 'da 2.900€', annual: 240, annualLabel: 'server + hosting', maint: 49, site: true },
    { val: 'ecommerce-completo', group: 'Siti e negozi', base: 3900, label: 'E-commerce su misura completo', short: 'E-commerce su misura', px: 'da 3.900€', annual: 240, annualLabel: 'server + hosting', maint: 49, site: true },
    { val: 'software', group: 'Software su misura', base: 4900, label: 'Gestionale su misura', short: 'Gestionale', px: 'da 4.900€', annual: 240, annualLabel: 'server + servizi', maint: 79 },
    { val: 'app', group: 'Software su misura', base: 6900, label: 'App mobile su misura', short: 'App mobile', px: 'da 6.900€', annual: 240, annualLabel: 'server + servizi', maint: 99 },
  ];
  /** Tipi raggruppati come nel listino, per i bottoni della domanda 01. */
  readonly typeGroups = [...new Set(this.types.map((t) => t.group))].map((g) => ({
    name: g,
    items: this.types.map((t, i) => ({ t, i })).filter((x) => x.t.group === g),
  }));
  private static readonly DEFAULT_TYPE = 4; // sito vetrina su misura
  readonly addons: AddonOpt[] = [
    { val: 'Prenotazioni online', price: 400, short: 'Prenotazioni online', px: '+400€' },
    { val: 'Area riservata / login', price: 500, short: 'Area riservata', px: '+500€' },
    { val: 'Blog / news gestibili', price: 250, short: 'Blog / news', px: '+250€' },
    { val: 'Newsletter / raccolta contatti', price: 200, short: 'Newsletter', px: '+200€' },
    { val: 'Galleria foto avanzata', price: 150, short: 'Galleria foto', px: '+150€' },
    { val: 'Chat WhatsApp integrata', price: 120, short: 'Chat WhatsApp', px: '+120€' },
    { val: 'Sito multilingua', price: 300, short: 'Multilingua', px: '+300€' },
  ];
  readonly googleOpts: GoogleOpt[] = [
    { setup: 0, mo: 0, label: 'No, per ora solo il sito', short: 'No, per ora', px: '' },
    { setup: 150, mo: 49, label: 'Profilo Google + Maps', short: 'Profilo Google', px: '+150€ · da 49€/mese' },
    {
      setup: 250,
      mo: 190,
      label: 'Google Ads',
      short: 'Google Ads',
      px: '+250€ · da 190€/mese',
      budget: '~300-500€/mese a Google (≈10-15€/giorno), lo decidi tu. Gestione 190€/mese fino a 500€ di budget, oltre da 350€/mese',
    },
    {
      setup: 200,
      mo: 49,
      label: 'Local Services Ads',
      short: 'Local Services Ads',
      px: '+200€ · da 49€/mese',
      budget: 'paghi per contatto ~15-30€ (molti con tetto ~300€/mese)',
    },
  ];
  readonly maintOpts: MaintOpt[] = [
    { maint: false, label: 'No, interventi a pacchetto', short: 'No, a pacchetto' },
    { maint: true, label: 'Sì, canone mensile', short: 'Sì, canone mensile' },
  ];
  readonly startOpts: SimpleOpt[] = [
    { label: 'Parto da zero', short: 'Parto da zero' },
    { label: 'Ho già un sito da rifare', short: 'Ho già un sito da rifare' },
    { label: 'Ho già dominio e hosting', short: 'Ho già dominio/hosting' },
    { label: 'Ho un sito WordPress o Shopify', short: 'Ho WordPress / Shopify' },
    { label: "Ho un prototipo fatto con l'AI", short: 'Ho un prototipo AI' },
  ];
  readonly whenOpts: SimpleOpt[] = [
    { label: 'Il prima possibile', short: 'Il prima possibile' },
    { label: 'Entro 1-2 mesi', short: 'Entro 1-2 mesi' },
    { label: 'Sto solo valutando', short: 'Sto solo valutando' },
  ];

  private readonly route = inject(ActivatedRoute);

  constructor() {
    // Preseleziona il pacchetto se arrivo da /servizi con ?tipo=... (solo lato browser, no mismatch SSG).
    afterNextRender(() => {
      const q = this.route.snapshot.queryParamMap;
      const i = this.types.findIndex((t) => t.val === q.get('tipo'));
      if (i >= 0) this.typeIdx.set(i);
      // Arrivo da /google con ?google=profilo|ads|lsa: preseleziono la voce Google.
      const g = ['', 'profilo', 'ads', 'lsa'].indexOf(q.get('google') || '');
      if (g > 0) this.googleIdx.set(g);
      // Provenienza da campagne (UTM): la infilo nel messaggio precompilato per il tracking manuale.
      // Cookieless: leggo solo i query param dell'URL, nessun cookie/tag.
      const parts = [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean);
      if (parts.length) this.adSource.set(parts.join(' / '));
      // Click-id di Google Ads: lo passo nel messaggio per l'attribuzione offline (nessun cookie/tag).
      const gc = q.get('gclid') || q.get('gbraid') || q.get('wbraid');
      if (gc) this.gclid.set(gc);
    });
  }

  // selezioni
  readonly typeIdx = signal(Preventivo.DEFAULT_TYPE);
  readonly packs = signal(1); // pacchetti da 3 ore (solo interventi)
  readonly pages = signal(5);
  readonly addonSel = signal<ReadonlySet<number>>(new Set());
  readonly googleIdx = signal(0);
  readonly maintIdx = signal(1); // default: canone
  readonly startIdx = signal(0);
  readonly whenIdx = signal(0);
  readonly note = signal('');
  // Provenienza campagna (es. "google / cpc"), popolata dagli UTM lato browser. Vuota = traffico organico.
  private readonly adSource = signal('');
  // Click-id di Google Ads (gclid/gbraid/wbraid) letto dall'URL. Vuoto = niente Ads.
  private readonly gclid = signal('');
  // Marker di provenienza per il messaggio: UTM + gclid. Vuoto = organico.
  private readonly adMarker = computed(() => {
    const p: string[] = [];
    const s = this.adSource();
    if (s) p.push(s);
    const g = this.gclid();
    if (g) p.push('gclid:' + g);
    return p.join(' · ');
  });

  // derivati
  readonly type = computed(() => this.types[this.typeIdx()]);
  readonly isVetrina = computed(() => this.type().val === 'vetrina');
  readonly hasPages = computed(() => !!this.type().pages);
  readonly isSite = computed(() => !!this.type().site);
  readonly isPacks = computed(() => this.type().val === 'interventi');
  readonly hasMaint = computed(() => this.type().maint > 0);
  // Numeri delle domande: progressivi sulle sole domande visibili per il tipo scelto.
  readonly qn = computed(() => {
    const keys = ['type', this.isPacks() || this.hasPages() ? 'qty' : '', this.isSite() ? 'addons' : '', 'google', this.hasMaint() ? 'maint' : '', 'start', 'when', 'note'].filter(Boolean);
    const n = (k: string) => String(keys.indexOf(k) + 1).padStart(2, '0');
    return { qty: n('qty'), addons: n('addons'), google: n('google'), maint: n('maint'), start: n('start'), when: n('when'), note: n('note') };
  });
  readonly pagesLabel = computed(() => {
    const n = this.pages();
    return n + (n === 1 ? ' pagina' : ' pagine');
  });
  private readonly pageExtra = computed(() =>
    this.hasPages() ? Math.max(0, this.pages() - 5) * 90 : 0,
  );
  private readonly addonTotal = computed(() =>
    this.isSite() ? [...this.addonSel()].reduce((sum, i) => sum + this.addons[i].price, 0) : 0,
  );
  private readonly google = computed(() => this.googleOpts[this.googleIdx()]);
  private readonly wantMaint = computed(() => this.hasMaint() && this.maintOpts[this.maintIdx()].maint);

  readonly oneTime = computed(() =>
    this.round10(this.type().base * (this.isPacks() ? this.packs() : 1) + this.pageExtra() + this.addonTotal() + this.google().setup),
  );
  private readonly monthly = computed(() => (this.wantMaint() ? this.type().maint : 0) + this.google().mo);

  readonly recap = computed<[string, string][]>(() => {
    const t = this.type();
    const rows: [string, string][] = [];
    rows.push(['Soluzione', t.label]);
    if (this.isPacks()) rows.push(['Pacchetti', this.packs() + ' × 3 ore']);
    if (this.hasPages())
      rows.push(['Pagine', this.pages() + (this.pageExtra() ? ' (+' + this.fmt(this.pageExtra()) + '€)' : '')]);
    if (this.isSite()) {
      const addonLabels = [...this.addonSel()].map((i) => this.addons[i].val);
      rows.push(['Funzioni extra', addonLabels.length ? addonLabels.join(', ') : 'nessuna']);
    }
    rows.push(['Google', this.google().label]);
    if (this.hasMaint()) {
      const m = this.maintOpts[this.maintIdx()];
      rows.push(['Manutenzione', this.wantMaint() ? m.label + ' (' + t.maint + '€/mese)' : m.label]);
    }
    rows.push(['Da dove', this.startOpts[this.startIdx()].label]);
    rows.push(['Quando', this.whenOpts[this.whenIdx()].label]);
    return rows;
  });

  readonly recurringHtml = computed(() => {
    const t = this.type();
    const parts: string[] = [];
    // Costi di terzi indicativi, a nome del cliente e pagati direttamente al fornitore:
    // il primo anno e' incluso solo per il sito vetrina su misura.
    if (t.annual) {
      const prefix = t.val === 'vetrina' || t.val === 'wordpress' ? '~' : 'da ~';
      const suffix = prefix === '~' ? '' : ' · varia col traffico';
      parts.push(
        (this.isVetrina() ? 'Dal 2° anno: <b>' : 'Ogni anno: <b>') + prefix + this.fmt(t.annual) + '€/anno</b> di ' + t.annualLabel + suffix + ' (a tuo nome, indicativo: dipende dal fornitore).',
      );
    } else if (t.annualNote) {
      parts.push('Ogni anno: ' + t.annualNote + ' (indicativo: dipende dal fornitore).');
    }
    const monthly = this.monthly();
    const gMo = this.google().mo;
    if (monthly > 0)
      parts.push(
        'Mensile: <b>~' +
          this.fmt(monthly) +
          '€/mese</b>' +
          (gMo
            ? ' (gestione Google ' +
              this.fmt(gMo) +
              '€' +
              (this.wantMaint() ? ' + manutenzione ' + t.maint + '€' : '') +
              ')'
            : '') +
          '.',
      );
    const budget = this.google().budget;
    if (budget) parts.push('Budget pubblicitario (a carico tuo, a Google): <b>' + budget + '</b>.');
    if (!parts.length) parts.push('Nessun costo ricorrente.');
    return parts.join('<br>');
  });

  private buildMessage(channel: 'WhatsApp' | 'Email'): string {
    const lines: string[] = [];
    lines.push('Ciao Alessio! Ho usato il configuratore sul sito:');
    lines.push('');
    this.recap().forEach((r) => lines.push('• ' + r[0] + ': ' + r[1]));
    lines.push('');
    lines.push('Stima una tantum: ~' + this.fmt(this.oneTime()) + '€');
    // Stesso riepilogo dei costi ricorrenti mostrato a schermo, senza HTML.
    this.recurringHtml()
      .split('<br>')
      .forEach((l) => lines.push(l.replace(/<[^>]+>/g, '')));
    const note = this.note().trim();
    if (note) {
      lines.push('');
      lines.push('Note: ' + note);
    }
    lines.push('');
    lines.push('Vorrei un preventivo preciso. Grazie!');
    // Marker di provenienza (canale + campagna UTM + gclid): solo se arrivo da una campagna, altrimenti messaggio pulito.
    const src = this.adMarker();
    if (src) {
      lines.push('');
      lines.push('(Da: ' + channel + ' · ' + src + ')');
    }
    return lines.join('\n');
  }

  private subject(): string {
    const src = this.adMarker();
    return 'Richiesta preventivo dal sito' + (src ? ' (' + src + ')' : '');
  }

  readonly waHref = computed(() => waHref(this.buildMessage('WhatsApp')));
  private readonly contact = inject(ContactService);
  trackWa(source: string): void {
    this.contact.trackWa(source);
  }
  readonly mailHref = computed(
    () =>
      'mailto:' +
      EMAIL +
      '?subject=' +
      encodeURIComponent(this.subject()) +
      '&body=' +
      encodeURIComponent(this.buildMessage('Email')),
  );

  readonly totalText = computed(() => this.fmt(this.oneTime()));
  readonly noteLeft = computed(() => 500 - this.note().length);

  // azioni
  selectType(i: number): void {
    this.typeIdx.set(i);
  }
  onPacks(e: Event): void {
    this.packs.set(parseInt((e.target as HTMLInputElement).value, 10));
  }
  toggleAddon(i: number): void {
    const next = new Set(this.addonSel());
    if (next.has(i)) next.delete(i);
    else next.add(i);
    this.addonSel.set(next);
  }
  isAddonOn(i: number): boolean {
    return this.addonSel().has(i);
  }
  onPages(e: Event): void {
    this.pages.set(parseInt((e.target as HTMLInputElement).value, 10));
  }
  onNote(e: Event): void {
    this.note.set((e.target as HTMLTextAreaElement).value);
  }
  // Azzera il configuratore e riporta tutte le scelte ai valori di partenza.
  reset(): void {
    this.typeIdx.set(Preventivo.DEFAULT_TYPE);
    this.packs.set(1);
    this.pages.set(5);
    this.addonSel.set(new Set());
    this.googleIdx.set(0);
    this.maintIdx.set(1);
    this.startIdx.set(0);
    this.whenIdx.set(0);
    this.note.set('');
  }

  private fmt(n: number): string {
    return n.toLocaleString('it-IT');
  }
  private round10(n: number): number {
    return Math.round(n / 10) * 10;
  }
}
