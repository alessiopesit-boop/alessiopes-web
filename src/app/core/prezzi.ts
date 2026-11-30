/**
 * Unica fonte dei prezzi. Modifica qui, non nelle pagine.
 *
 * Li leggono: `/servizi` (listino), `/google` (listino Google), `/preventivo`
 * (configuratore + testo WhatsApp del riepilogo) e il JSON-LD `hasOfferCatalog`
 * (generato dal `SeoService`). Fuori da queste tre pagine i miei prezzi non
 * compaiono: lo controlla `npm run check-prezzi` (gira in `prebuild`).
 *
 * Importi in euro, IVA non applicata (regime forfettario).
 */

/** "fisso" = prezzo esatto, "da" = a partire da, "mensile"/"annuo" = ricorrente. */
export type PrezzoTipo = 'fisso' | 'da' | 'mensile' | 'annuo';

/** Costo di terzi (hosting, server...) a nome del cliente: sempre indicativo. */
export interface CostoAnnuo {
  importo: number;
  /** Cosa copre, es. "dominio + hosting". */
  voce: string;
  /** true = "da ~X€/anno". */
  da?: boolean;
}

export interface Prezzo {
  id: string;
  /** Nome del servizio (JSON-LD e riepiloghi). */
  nome: string;
  gruppo: 'Parti da qui' | 'Siti e negozi' | 'Software su misura' | 'Google';
  prezzo: number;
  tipo: PrezzoTipo;
  /** Canone ricorrente mio: manutenzione (siti/app) o gestione (Google), "da X€/mese". 0 = nessuno. */
  canone: number;
  /** Mesi di manutenzione inclusi nel prezzo. */
  manutenzioneInclusa: number;
  /** Tempi di consegna, testo libero. */
  consegna?: string;
  /** Ancora della card (senza #). */
  ancora: string;
  pagina: 'servizi' | 'google';
  costoAnnuo?: CostoAnnuo;
  note?: string;
  /** false = non compare in listino né nel JSON-LD. */
  visibile: boolean;
}

const LISTA = [
  // ---- Parti da qui
  { id: 'verifica', nome: 'Verifica dei tuoi strumenti digitali e AI', gruppo: 'Parti da qui', prezzo: 190, tipo: 'fisso', canone: 0, manutenzioneInclusa: 0, consegna: '5 giorni lavorativi', ancora: 'verifica', pagina: 'servizi', note: 'Include fino a 1 ora di sistemazioni urgenti.', visibile: true },
  { id: 'accessibilita', nome: 'Verifica accessibilità e-commerce', gruppo: 'Parti da qui', prezzo: 290, tipo: 'fisso', canone: 0, manutenzioneInclusa: 0, consegna: '7 giorni lavorativi', ancora: 'accessibilita', pagina: 'servizi', note: 'Fino a 6 modelli di pagina. Non è una certificazione.', visibile: true },
  { id: 'prototipo', nome: 'Da prototipo AI a strumento affidabile', gruppo: 'Parti da qui', prezzo: 900, tipo: 'da', canone: 0, manutenzioneInclusa: 0, consegna: 'li definiamo insieme', ancora: 'prototipo', pagina: 'servizi', visibile: true },
  { id: 'interventi', nome: 'Interventi su un sito che hai già (pacchetto 3 ore)', gruppo: 'Parti da qui', prezzo: 150, tipo: 'fisso', canone: 0, manutenzioneInclusa: 0, ancora: 'interventi', pagina: 'servizi', note: 'Pacchetto 3 ore, ore valide 6 mesi.', visibile: true },
  // ---- Siti e negozi
  { id: 'wordpress', nome: 'Sito WordPress essenziale', gruppo: 'Siti e negozi', prezzo: 590, tipo: 'da', canone: 25, manutenzioneInclusa: 3, ancora: 'wordpress', pagina: 'servizi', costoAnnuo: { importo: 90, voce: 'hosting' }, visibile: true },
  { id: 'vetrina', nome: 'Sito vetrina su misura', gruppo: 'Siti e negozi', prezzo: 890, tipo: 'da', canone: 15, manutenzioneInclusa: 3, consegna: '1-2 settimane', ancora: 'vetrina', pagina: 'servizi', costoAnnuo: { importo: 90, voce: 'dominio + hosting' }, note: 'Primo anno di dominio e hosting incluso.', visibile: true },
  { id: 'gestionale', nome: 'Sito con area riservata', gruppo: 'Siti e negozi', prezzo: 2400, tipo: 'da', canone: 39, manutenzioneInclusa: 3, consegna: '3-5 settimane', ancora: 'gestionale', pagina: 'servizi', costoAnnuo: { importo: 180, voce: 'server + hosting', da: true }, visibile: true },
  { id: 'negozio', nome: 'Negozio su Shopify o WooCommerce', gruppo: 'Siti e negozi', prezzo: 1490, tipo: 'da', canone: 39, manutenzioneInclusa: 3, ancora: 'negozio', pagina: 'servizi', costoAnnuo: { importo: 120, voce: 'hosting WooCommerce' }, note: "Su Shopify c'è invece l'abbonamento, pagato dal cliente a Shopify.", visibile: true },
  { id: 'ecommerce', nome: 'E-commerce headless', gruppo: 'Siti e negozi', prezzo: 2900, tipo: 'da', canone: 49, manutenzioneInclusa: 3, consegna: '3-6 settimane', ancora: 'ecommerce', pagina: 'servizi', costoAnnuo: { importo: 240, voce: 'server + hosting', da: true }, note: 'Sul gestionale del cliente.', visibile: true },
  { id: 'ecommerce-completo', nome: 'E-commerce su misura completo', gruppo: 'Siti e negozi', prezzo: 3900, tipo: 'da', canone: 49, manutenzioneInclusa: 3, consegna: '3-6 settimane', ancora: 'ecommerce', pagina: 'servizi', costoAnnuo: { importo: 240, voce: 'server + hosting', da: true }, visibile: true },
  // ---- Software su misura
  { id: 'software', nome: 'Gestionale su misura', gruppo: 'Software su misura', prezzo: 4900, tipo: 'da', canone: 79, manutenzioneInclusa: 3, consegna: 'li definiamo insieme', ancora: 'software', pagina: 'servizi', costoAnnuo: { importo: 240, voce: 'server + servizi', da: true }, visibile: true },
  { id: 'app', nome: 'App mobile su misura', gruppo: 'Software su misura', prezzo: 6900, tipo: 'da', canone: 99, manutenzioneInclusa: 3, consegna: 'li definiamo insieme', ancora: 'app', pagina: 'servizi', costoAnnuo: { importo: 240, voce: 'server + servizi', da: true }, visibile: true },
  // ---- Google (setup una tantum + gestione mensile facoltativa; il budget pubblicitario è sempre a parte)
  { id: 'google-profilo', nome: 'Profilo Google + Maps (creazione)', gruppo: 'Google', prezzo: 150, tipo: 'fisso', canone: 49, manutenzioneInclusa: 0, ancora: 'profilo', pagina: 'google', note: 'Gestione mensile facoltativa.', visibile: true },
  { id: 'google-ads', nome: 'Google Ads (setup)', gruppo: 'Google', prezzo: 250, tipo: 'fisso', canone: 190, manutenzioneInclusa: 0, ancora: 'ads', pagina: 'google', note: 'Il canone vale fino a una soglia di budget, oltre sale: vedi GOOGLE_ADS_OLTRE.', visibile: true },
  { id: 'google-lsa', nome: 'Local Services Ads (setup)', gruppo: 'Google', prezzo: 200, tipo: 'fisso', canone: 49, manutenzioneInclusa: 0, ancora: 'lsa', pagina: 'google', note: 'Include il supporto a verifiche e documenti richiesti da Google.', visibile: true },
] as const satisfies readonly Prezzo[];

export type PrezzoId = (typeof LISTA)[number]['id'];
export const LISTINO: readonly Prezzo[] = LISTA;
export const P = Object.fromEntries(LISTA.map((p) => [p.id, p])) as Record<PrezzoId, Prezzo>;

/** Google Ads: soglia di budget coperta dal canone base e canone oltre la soglia. */
export const GOOGLE_ADS_OLTRE = { sogliaBudget: 500, canone: 350 };
/** Interventi: tariffa oraria del pacchetto (150€ / 3 ore). */
export const ORA = 50;
/** Sito vetrina: pagine incluse e prezzo di ogni pagina in più (solo configuratore). */
export const PAGINE = { incluse: 5, extra: 90 };
/** Funzioni extra per siti e negozi (solo configuratore). */
export const ADDON = [
  { nome: 'Prenotazioni online', breve: 'Prenotazioni online', prezzo: 400 },
  { nome: 'Area riservata / login', breve: 'Area riservata', prezzo: 500 },
  { nome: 'Blog / news gestibili', breve: 'Blog / news', prezzo: 250 },
  { nome: 'Newsletter / raccolta contatti', breve: 'Newsletter', prezzo: 200 },
  { nome: 'Galleria foto avanzata', breve: 'Galleria foto', prezzo: 150 },
  { nome: 'Chat WhatsApp integrata', breve: 'Chat WhatsApp', prezzo: 120 },
  { nome: 'Sito multilingua', breve: 'Multilingua', prezzo: 300 },
] as const;

/** 1490 -> "1.490€". */
export function eur(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '€';
}
/** Prezzo leggibile: "190€" oppure "da 890€". */
export function prezzoLabel(p: Prezzo): string {
  return (p.tipo === 'da' ? 'da ' : '') + eur(p.prezzo);
}
/** Costo annuo leggibile: "~90€/anno" oppure "da ~240€/anno". */
export function annuoLabel(c: CostoAnnuo): string {
  return (c.da ? 'da ' : '') + '~' + eur(c.importo) + '/anno';
}

/** JSON-LD OfferCatalog del ProfessionalService, generato dal listino. */
export function offerCatalog(origin: string): unknown {
  return {
    '@type': 'OfferCatalog',
    name: 'Servizi e prezzi',
    url: origin + '/servizi/',
    itemListElement: LISTINO.filter((p) => p.visibile).map((p) => ({
      '@type': 'Offer',
      url: `${origin}/${p.pagina}/#${p.ancora}`,
      itemOffered: { '@type': 'Service', name: p.nome },
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'EUR',
        [p.tipo === 'da' ? 'minPrice' : 'price']: p.prezzo,
      },
    })),
  };
}
