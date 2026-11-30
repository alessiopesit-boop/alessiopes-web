/**
 * Registro dei servizi del listino `/servizi` (nome + ancora).
 *
 * Una sola fonte per il nome che finisce nei messaggi WhatsApp precompilati
 * ("Ciao Alessio, mi interessa: <nome>…") e per i link "Vedi …" dei box CTA
 * negli articoli. L'id coincide con l'ancora della card in `servizi.html`
 * (o della pagina `/google`, `/preventivo`).
 */
export interface ServiceRef {
  /** Nome leggibile, usato nel messaggio WhatsApp. */
  name: string;
  /** Rotta della pagina che lo descrive. */
  path: string;
  /** Ancora nella pagina (id della card). */
  fragment?: string;
  /** Testo del link secondario nei box CTA. */
  linkLabel: string;
}

const REGISTRY = {
  verifica: { name: 'Verifica degli strumenti digitali e AI', path: '/servizi', fragment: 'verifica', linkLabel: 'Vedi la verifica' },
  accessibilita: { name: 'Verifica accessibilità e-commerce', path: '/servizi', fragment: 'accessibilita', linkLabel: "Vedi la verifica accessibilità" },
  prototipo: { name: 'Da prototipo AI a strumento affidabile', path: '/servizi', fragment: 'prototipo', linkLabel: 'Vedi come funziona' },
  interventi: { name: 'Interventi su un sito esistente', path: '/servizi', fragment: 'interventi', linkLabel: 'Vedi gli interventi' },
  wordpress: { name: 'Sito WordPress essenziale', path: '/servizi', fragment: 'wordpress', linkLabel: 'Vedi il sito WordPress' },
  vetrina: { name: 'Sito vetrina su misura', path: '/servizi', fragment: 'vetrina', linkLabel: 'Vedi il sito vetrina' },
  gestionale: { name: 'Sito con area riservata', path: '/servizi', fragment: 'gestionale', linkLabel: "Vedi il sito con area riservata" },
  negozio: { name: 'Negozio su Shopify o WooCommerce', path: '/servizi', fragment: 'negozio', linkLabel: 'Vedi il negozio online' },
  ecommerce: { name: 'E-commerce headless o su misura completo', path: '/servizi', fragment: 'ecommerce', linkLabel: "Vedi l'e-commerce" },
  software: { name: 'Gestionale su misura', path: '/servizi', fragment: 'software', linkLabel: 'Vedi il gestionale' },
  app: { name: 'App mobile', path: '/servizi', fragment: 'app', linkLabel: "Vedi l'app mobile" },
  google: { name: 'Farsi trovare su Google', path: '/google', linkLabel: 'Vedi come farti trovare' },
  'google-profilo': { name: 'Profilo Google + Maps', path: '/google', fragment: 'profilo', linkLabel: 'Vedi il Profilo Google' },
  'google-ads': { name: 'Google Ads', path: '/google', fragment: 'ads', linkLabel: 'Vedi Google Ads' },
  'google-lsa': { name: 'Local Services Ads', path: '/google', fragment: 'lsa', linkLabel: 'Vedi i Local Services Ads' },
  preventivo: { name: 'Preventivo', path: '/preventivo', linkLabel: 'Calcola il preventivo' },
} satisfies Record<string, ServiceRef>;

export type ServiceId = keyof typeof REGISTRY;
export const SERVICES: Record<ServiceId, ServiceRef> = REGISTRY;
