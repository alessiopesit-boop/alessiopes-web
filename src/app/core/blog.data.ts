/**
 * Registro centrale degli articoli/guide del blog.
 *
 * Una sola fonte per: indice `/blog`, rotte `/blog/<slug>`, meta SEO (title,
 * description, JSON-LD Article/FAQ), "guide correlate" e sitemap.
 *
 * Per aggiungere un articolo: 1) aggiungi una voce qui; 2) crea il componente
 * pagina in `pages/blog/<slug>/` che usa `<app-article slug="...">`;
 * 3) aggiungi la rotta in `app.routes.ts` e l'URL in `public/sitemap.xml`.
 */
import type { ServiceId } from './services.data';

/** CTA WhatsApp dell'articolo (box a metà e finale). Tutto facoltativo: senza, valgono i default. */
export interface ArticleCta {
  /** Servizio collegato: link secondario del box (es. 'verifica', 'preventivo'). */
  service?: ServiceId;
  /** Titolo e testo del box a metà articolo. */
  heading?: string;
  text?: string;
  /** Box finale: servizio e testo propri (senza, il box finale usa `service` e il testo standard). */
  end?: { service?: ServiceId; heading?: string; text?: string };
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  /** Title del tab + og:title (senza suffisso brand, lo aggiunge la rotta). */
  title: string;
  /** <h1> dell'articolo (può differire dal title SEO). */
  h1: string;
  /** Sottotitolo/dek sotto l'h1. */
  dek: string;
  /** Meta description (~150-160 caratteri). */
  description: string;
  /** Etichetta categoria, es. "Guida · Prezzi". */
  category: string;
  /** Foglia delle briciole + voce nell'indice, es. "Quanto costa un sito web". */
  crumb: string;
  /** ISO yyyy-mm-dd: prima pubblicazione (non cambiarla più). */
  datePublished: string;
  /** ISO yyyy-mm-dd: ultima revisione vera. */
  dateModified: string;
  /** Data leggibile per la UI, es. "24 giugno 2026". */
  dateLabel: string;
  /** Stima minuti di lettura (mostrata nell'indice; l'articolo la calcola live). */
  readingMin: number;
  keywords?: string;
  /** FAQ: DEVONO combaciare 1:1 con quelle visibili nell'articolo. */
  faq?: FaqItem[];
  /** CTA WhatsApp (box a metà e finale): servizio collegato e testo proprio. */
  cta?: ArticleCta;
}

export const ARTICLES: Article[] = [
  {
    slug: 'cosa-deve-avere-un-sito-per-legge',
    title: 'Cosa deve avere un sito per legge nel 2027',
    h1: "Cosa deve avere per legge il sito di un'attività: la checklist 2027",
    dek: "Partita IVA, privacy, cookie. E se vendi online, due novità del 2026 che molti negozi non hanno ancora: il pulsante di recesso e l'avviso sulla garanzia.",
    description:
      "Cosa deve avere per legge il sito di un'attività nel 2027: P.IVA, privacy, cookie e, se vendi online, pulsante di recesso e avviso sulla garanzia.",
    category: 'Guida · Normativa',
    crumb: 'Sito a norma di legge',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    dateLabel: '29 dicembre 2026',
    readingMin: 7,
    cta: {
      service: 'interventi',
      heading: 'Al tuo sito manca qualcosa di questa lista?',
      text: "Lo aggiungo io, sul sito che hai già: WordPress, WooCommerce, Shopify o su misura. Ti dico prima quanto costa.",
      end: {
        service: 'verifica',
        heading: 'Non sai a che punto è il tuo sito?',
        text: 'Te lo controllo io: cosa manca, cosa è da aggiornare e da dove partire. Non sostituisce un consulente legale.',
      },
    },
    keywords:
      'cosa deve avere un sito per legge, obblighi sito web 2027, partita iva sito web, pulsante di recesso ecommerce, avviso armonizzato garanzia legale, sito a norma, obblighi ecommerce',
    faq: [
      {
        q: 'La partita IVA va messa sul sito anche se non vendo online?',
        a: "Sì. Per l'Agenzia delle Entrate chi ha la partita IVA e un sito collegato all'attività deve indicarla nella home page, anche se il sito serve solo a farsi conoscere. Dal 2027 le regole IVA passano nel nuovo Testo unico, ma l'obbligo resta.",
      },
      {
        q: 'Il banner dei cookie serve sempre?',
        a: "No. Se il sito usa solo cookie tecnici, o statistiche senza cookie e senza profilazione, basta l'informativa. Il banner con il consenso serve quando ci sono cookie o strumenti che profilano: pixel pubblicitari, alcune mappe o video incorporati, statistiche non anonime.",
      },
      {
        q: "Cos'è il pulsante di recesso?",
        a: "È una funzione che dal 19 giugno 2026 deve avere chi vende online ai consumatori: un comando ben visibile, con una scritta tipo \"recedere dal contratto qui\", che permette al cliente di annullare l'acquisto entro il termine di recesso. Poi una conferma, e una ricevuta che il cliente deve ricevere, per esempio via email.",
      },
      {
        q: "Cos'è l'avviso armonizzato sulla garanzia?",
        a: "È un riquadro ufficiale europeo, a colori, che spiega al cliente la garanzia legale di conformità. Dal 27 settembre 2026 chi vende beni ai consumatori, anche online, deve mostrarlo prima dell'acquisto. Il modello è fisso e non si modifica.",
      },
      {
        q: 'Devo ancora mettere il link alla piattaforma ODR?',
        a: "No. La piattaforma europea per le controversie online è stata chiusa il 20 luglio 2025 e l'obbligo di linkarla è venuto meno. Se il tuo sito o le condizioni di vendita la citano ancora, conviene toglierla.",
      },
      {
        q: 'Chi scrive privacy policy e condizioni di vendita?',
        a: "Per i testi legali la scelta più sicura è un consulente o un servizio specializzato, che li tiene aggiornati. Io mi occupo della parte tecnica: metterli sul sito nel posto giusto, collegare il banner dei cookie, aggiungere il pulsante di recesso e l'avviso sulla garanzia.",
      },
    ],
  },
  {
    slug: 'fai-da-te-quando-basta',
    title: 'Sito fai-da-te: quando basta e quando no',
    h1: 'Il cancello con lo scotch: quando il fai-da-te basta e quando no',
    dek: "Hai un sito WordPress o Shopify, o uno strumento fatto da te con l'AI, e ti chiedi se rifarlo. La domanda giusta non è se è fatto bene, ma quanto ti costa se cede.",
    description:
      'Sito o strumento fatto da te: quando il fai-da-te basta, quando non più e un test in 3 domande per scegliere se tenerlo, sistemarlo o rifarlo.',
    category: 'Guida · Scelte',
    crumb: 'Fai-da-te: basta o no?',
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    dateLabel: '30 novembre 2026',
    readingMin: 5,
    cta: {
      service: 'interventi',
      heading: 'Il tuo cancello regge ma cigola?',
      text: 'Se si può, lo sistemiamo senza rifarlo: prima ti dico cosa serve e quanto costa.',
      end: { service: 'verifica', heading: 'Non sai quanto regge?', text: 'Te lo dico io, con una verifica di dati, backup e privacy.' },
    },
    keywords: 'sito fai da te, rifare o sistemare il sito, sito wordpress fatto da me, conviene rifare il sito',
    faq: [
      {
        q: 'WordPress va bene per una piccola attività?',
        a: 'Sì, spesso basta. Per un sito di poche pagine, aggiornato ogni tanto, WordPress fa bene il suo lavoro: va tenuto aggiornato e serve un backup. Il su misura conviene quando contano velocità, funzioni particolari o il collegamento al tuo gestionale.',
      },
      {
        q: 'Quando conviene rifare il sito?',
        a: 'Quando tenerlo in piedi costa più di quanto rende: toppe continue, clienti persi, nessuno che sa metterci le mani. Se il sito funziona e porta contatti, di solito conviene sistemarlo.',
      },
      {
        q: "Posso sistemare io con l'AI?",
        a: "Spesso sì, per le piccole cose: un testo, una pagina, un'impostazione. Conviene farsi aiutare quando ci sono pagamenti o dati dei clienti, quando un errore può fermare il sito o quando non sai come tornare indietro se qualcosa va storto.",
      },
    ],
  },
  {
    slug: 'strumento-fatto-con-ai-10-domande',
    title: "Strumento fatto con l'AI: 10 domande da farsi",
    h1: "Con l'AI tutti sanno fare. La differenza la fa chi sa cosa chiedere",
    dek: "Ti sei fatto da solo un gestionale, un'automazione o un assistente, e funziona. Le 10 domande per capire se puoi fidarti, prima che qualcosa si rompa.",
    description:
      "Ti sei fatto un gestionale o un'automazione con l'AI? 10 domande su dati, backup, privacy e fatture per capire se puoi fidarti, prima che si rompa.",
    category: 'Guida · Checklist',
    crumb: "Strumento fatto con l'AI",
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    dateLabel: '30 novembre 2026',
    readingMin: 5,
    cta: {
      service: 'verifica',
      heading: 'A tre di queste domande non sai rispondere?',
      text: "Te lo verifico io: dove stanno i dati, i backup, cosa può fare l'assistente da solo.",
      end: { service: 'prototipo', heading: 'Il tuo strumento ora lo usano in due e i dati crescono?', text: 'Lo rendiamo affidabile, partendo da quello che hai già.' },
    },
    keywords:
      "gestionale fatto con l'ai, automazione fatta con chatgpt, posso fidarmi di uno strumento fatto con l'ai, backup e privacy piccola attività",
    faq: [
      {
        q: 'Devo per forza rifare lo strumento?',
        a: "No, quasi mai. Si parte da quello che hai: spesso bastano un backup vero, password in ordine e qualche regola su cosa può fare l'assistente da solo. Rifarlo ha senso solo se non regge più il lavoro che gli chiedi.",
      },
      {
        q: 'Quanto tempo serve per una verifica?',
        a: "La consegna è in 5 giorni lavorativi. Ricevi un report in parole semplici con le priorità, e le piccole cose urgenti le sistemo io, comprese nel prezzo. Il prezzo è fisso ed è nel listino, nella pagina servizi.",
      },
      {
        q: "Posso farmi aiutare dall'AI a rispondere alle domande?",
        a: "Sì, per capire e per sistemare i punti più semplici, come impostare un backup. Ma se chiedi all'AI che ha costruito lo strumento se è tutto a posto, guarda con gli stessi occhi con cui l'ha costruito: per il controllo serve qualcuno che non l'ha fatto.",
      },
    ],
  },
  {
    slug: 'lavorare-sul-tuo-sito-senza-rischi',
    title: 'Lavorare sul tuo sito, senza rischi',
    h1: 'Come lavoro sul tuo sito WordPress o Shopify, senza rischi',
    dek: 'Le regole che seguo ogni volta che metto le mani su un sito: perché il tuo sito, e i dati dei tuoi clienti, restino al sicuro.',
    description:
      'Come lavoro sul tuo sito WordPress, WooCommerce o Shopify: copia di sicurezza, lavoro su una copia, accessi minimi, niente azioni senza conferma e report.',
    category: 'Guida · Metodo',
    crumb: 'Lavorare sul sito senza rischi',
    datePublished: '2026-11-30',
    dateModified: '2026-12-01',
    dateLabel: '30 novembre 2026',
    readingMin: 4,
    cta: {
      service: 'interventi',
      heading: 'Hai un sito WordPress, WooCommerce o Shopify da sistemare?',
      text: 'Ci lavoro con questo metodo.',
      end: { service: 'verifica', heading: "Ti sei fatto qualcosa da solo con l'AI?", text: 'Te lo verifico io, con le stesse regole.' },
    },
    keywords:
      'modifiche sito wordpress sicurezza, dare accesso al sito a uno sviluppatore, backup sito prima delle modifiche, lavorare su shopify in sicurezza',
    faq: [
      {
        q: 'Devo darti la password di amministratore?',
        a: 'No. Creiamo un accesso dedicato solo a me, con i permessi che servono per quel lavoro: su WordPress una password per le applicazioni, su Shopify un account collaboratore. A fine lavoro lo chiudo.',
      },
      {
        q: 'Se qualcosa va storto, il mio sito si rompe?',
        a: 'Il sito online no: lavoro su una copia, non sul sito che usano i tuoi clienti. Prima di iniziare faccio una copia di sicurezza e controllo che si possa ripristinare. Le modifiche vanno online solo dopo il controllo finale.',
      },
      {
        q: 'Vedi i dati dei miei clienti?',
        a: "Solo se il lavoro lo richiede, e lo concordiamo prima per iscritto. Quando posso evito di vederli. Se devo accedervi, facciamo l'accordo previsto dalla legge sulla privacy; per il tuo caso specifico conviene sentire un consulente privacy.",
      },
    ],
  },
  {
    slug: 'accessibilita-e-commerce-obbligo',
    title: 'Accessibilità e-commerce: obbligo e cosa fare',
    h1: 'Accessibilità del sito e-commerce: cosa chiede la legge e come metterti in regola',
    dek: "Dal 28 giugno 2025 molte aziende che vendono online ai consumatori devono avere un sito accessibile. Chi è obbligato, chi è esentato, cosa controllare per primo e perché un widget non basta.",
    description:
      'E-commerce accessibile: chi è obbligato dal D.Lgs. 82/2022, chi è esente, cosa controllare per primo e come adeguare il sito, senza widget inutili.',
    category: 'Guida · Normativa',
    crumb: 'Accessibilità e-commerce',
    datePublished: '2026-10-30',
    dateModified: '2026-12-01',
    dateLabel: '30 ottobre 2026',
    readingMin: 8,
    cta: {
      service: 'accessibilita',
      heading: 'Non sai se sei obbligato, o a che punto è il tuo negozio?',
      text: 'Te lo verifico io: le pagine che contano, obbligo o esenzione, report con le priorità.',
      end: {
        service: 'accessibilita',
        heading: 'Vuoi sapere cosa sistemare per primo?',
        text: 'Ti do un report con le priorità, su WooCommerce, Shopify o su misura. Non è una certificazione: è il punto da cui partire.',
      },
    },
    keywords:
      'accessibilità e-commerce, ecommerce accessibile, european accessibility act, eaa e-commerce, d.lgs. 82/2022, chi è esente obbligo accessibilità, adeguare ecommerce accessibilità, wcag 2.1 aa',
    faq: [
      {
        q: 'Il mio e-commerce è obbligato a essere accessibile?',
        a: "Se vendi online ai consumatori e la tua azienda non è una microimpresa, molto probabilmente sì: dal 28 giugno 2025 il D.Lgs. 82/2022, che recepisce l'European Accessibility Act, vale anche per i servizi di commercio elettronico. Sono esentate le microimprese che forniscono servizi, cioè meno di 10 persone e fatturato annuo oppure totale di bilancio fino a 2 milioni di euro.",
      },
      {
        q: 'Cosa serve per avere un e-commerce accessibile?',
        a: 'Che chiunque possa trovare, scegliere e pagare anche senza mouse, con un lettore di schermo o con la vista stanca. In pratica il riferimento sono le WCAG 2.1 livello AA, attraverso la norma EN 301 549: tastiera, contrasti, testi alternativi, moduli chiari. In più il negozio deve spiegare, nelle condizioni generali o in un documento equivalente, come soddisfa i requisiti.',
      },
      {
        q: "Chi è esente dall'obbligo di accessibilità?",
        a: 'Le microimprese che forniscono servizi: meno di 10 persone e fatturato annuo oppure totale di bilancio fino a 2 milioni di euro. La legge prevede anche una deroga per onere sproporzionato, che va valutata e documentata, e periodi transitori per prodotti e contratti già esistenti. Per il tuo caso, un consulente legale.',
      },
      {
        q: "Come adeguare l'e-commerce all'accessibilità?",
        a: "Si parte da una verifica, automatica e a mano, delle pagine del percorso d'acquisto: prodotto, carrello, checkout, registrazione. Poi si correggono i problemi in ordine di priorità, nel codice del sito e non con un widget, e si ricontrolla a ogni modifica. Su WooCommerce e Shopify spesso si interviene su tema, plugin o app; su un sito vecchio a volte conviene rifarlo.",
      },
      {
        q: "Basta installare un widget o un plugin per l'accessibilità?",
        a: "No. I widget (detti overlay) aggiungono un pannello di opzioni sopra il sito, ma non correggono il codice: se un pulsante non si usa da tastiera o un campo del checkout non ha un'etichetta, il problema resta. L'accessibilità si ottiene sistemando il sito, non coprendolo.",
      },
      {
        q: "Sono una microimpresa: posso ignorare l'accessibilità?",
        a: "Per legge sei esentato, ma conviene comunque curarla: un sito accessibile è più facile da usare per tutti (anche da telefono o per chi ha la vista stanca), e se l'azienda supera le soglie l'obbligo scatta. Partire con un sito fatto bene costa meno che rifarlo dopo.",
      },
      {
        q: 'Chi controlla e cosa rischio se non sono in regola?',
        a: "La vigilanza sui servizi è affidata ad AgID, che esamina i reclami e può chiedere di correggere i problemi entro un termine; se non succede, può arrivare a far oscurare il servizio. Per la maggior parte delle aziende le sanzioni previste dall'art. 24 del D.Lgs. 82/2022 vanno da 5.000 a 40.000 euro, e da 2.500 a 30.000 euro per chi non adotta le misure correttive richieste; per alcune aziende molto grandi vale una sanzione diversa, prevista dalla legge 4/2004. Per il tuo caso, un consulente legale.", // check-prezzi: mercato
      },
    ],
  },

  {
    slug: 'quanto-costa-un-ecommerce',
    title: 'Quanto costa un e-commerce nel 2026?',
    h1: 'Quanto costa un e-commerce? La guida a costi e prezzi reali',
    dek: 'Aprire un negozio online: cifre vere per un e-commerce sul tuo gestionale o su misura, cosa fa salire il conto, i costi che restano ogni anno e dove si perdono (o si guadagnano) le vendite.',
    description:
      'Quanto costa un e-commerce? Prezzi reali di un negozio online su misura o sul tuo gestionale, cosa fa salire il conto e le voci che restano ogni anno.',
    category: 'Guida · Prezzi',
    crumb: 'Quanto costa un e-commerce',
    datePublished: '2026-07-24',
    dateModified: '2026-12-01',
    dateLabel: '24 luglio 2026',
    readingMin: 5,
    cta: { service: 'preventivo', heading: "Vuoi una cifra sul tuo negozio?", text: "Scrivimi due righe sul tuo negozio, oppure fatti una stima da solo con il configuratore, in un minuto e senza impegno." },
    keywords:
      'quanto costa un e-commerce, costi ecommerce, costo ecommerce, prezzo sito ecommerce, costi negozio online, prezzo e-commerce, aprire un e-commerce',
    faq: [
      {
        q: 'Meglio una piattaforma pronta (Shopify) o un e-commerce su misura?',
        a: "Shopify è ottimo per partire e per molti basta: si apre in fretta e costa poco all'inizio, anche se il canone cresce con le app e le commissioni. Un e-commerce su misura costa di più all'inizio ma è tuo, più veloce e senza canoni a sorpresa: si può anche costruire sopra la piattaforma o il gestionale che già usi, così non rifai il magazzino. Conviene quando fai volumi o vuoi qualcosa di diverso dal negozio standard.",
      },
      {
        q: 'Ho già un gestionale: posso venderci online sopra?',
        a: 'Sì, ed è spesso la scelta migliore: si costruisce il negozio sopra il gestionale che già usi (headless), così prodotti, prezzi e magazzino li gestisci come sempre da un unico posto, senza doppio lavoro né migrazioni.',
      },
      {
        q: 'Quanto costa mantenere un e-commerce ogni anno?',
        a: "Più di una vetrina: serve un server vero, perché il negozio deve reggere traffico, pagamenti e ordini insieme. I costi annui sono nel listino, nella pagina servizi. A parte c'è il budget pubblicitario, che va a Google o Meta e decidi tu: un negozio senza visite non vende.",
      },
    ],
  },
  {
    slug: 'magazzino-unico-negozio-e-ecommerce',
    title: 'Magazzino unico tra negozio ed e-commerce',
    h1: 'Magazzino unico tra negozio ed e-commerce: come smettere di vendere ciò che non hai',
    dek: "Vendi in negozio e online, ma le giacenze non tornano mai: ordini su prodotti finiti, rimborsi, clienti delusi. Come collegare cassa, gestionale e sito perché il magazzino sia uno solo.",
    description:
      "Magazzino unico tra negozio ed e-commerce: come collegare cassa, gestionale e sito per avere giacenze giuste ed evitare ordini su prodotti esauriti.",
    category: 'Guida · E-commerce',
    crumb: 'Magazzino unico negozio ed e-commerce',
    datePublished: '2026-10-30',
    dateModified: '2026-12-01',
    dateLabel: '30 ottobre 2026',
    readingMin: 6,
    cta: { service: 'ecommerce', heading: "Il tuo magazzino non torna?", text: "Raccontami che gestionale usi e come vendi: ti dico quale strada ha senso per te, anche se è un modulo da poche centinaia di euro." },
    keywords:
      'magazzino unico negozio e online, sincronizzare magazzino e-commerce, e-commerce collegato al gestionale, giacenze negozio fisico e online, integrazione gestionale e-commerce, overselling',
    faq: [
      {
        q: 'Posso collegare il mio gestionale al sito e-commerce?',
        a: "Quasi sempre sì. Se il gestionale ha delle API (un modo ufficiale per far parlare i programmi tra loro) si collega direttamente; se non le ha, spesso si può lavorare con le esportazioni automatiche dei dati. La prima cosa da verificare è proprio questa, prima di parlare di grafica.",
      },
      {
        q: 'Meglio un modulo pronto o un collegamento su misura?',
        a: "Se esiste un modulo affidabile per il tuo gestionale e la tua piattaforma, e fa quello che ti serve, spesso è la scelta più economica: usalo. Il su misura conviene quando il modulo non esiste, non copre il tuo processo (cassa, preordini, più magazzini) o quando vuoi rifare anche il sito.",
      },
      {
        q: 'Lo scanner in cassa sostituisce il registratore telematico?',
        a: "No. Lo scanner collegato al magazzino serve a scaricare le giacenze quando vendi in negozio, così il sito sa cosa è rimasto. Lo scontrino e la parte fiscale restano al registratore telematico, che continua a funzionare come prima.",
      },
    ],
  },
  {
    slug: 'quanto-costa-un-sito-web',
    title: 'Quanto costa un sito web nel 2026?',
    h1: 'Quanto costa un sito web nel 2026? La guida ai prezzi reali',
    dek: 'Cifre vere, non "a partire da" buttati a caso: quanto spendere per un sito vetrina, un e-commerce o un gestionale, cosa fa salire il conto e dove puoi risparmiare senza pentirtene.',
    description:
      'Quanto costa un sito web per una piccola attività nel 2026? Prezzi reali per vetrina, e-commerce e gestionale, cosa li fa salire e come non pagare troppo.',
    category: 'Guida · Prezzi',
    crumb: 'Quanto costa un sito web',
    datePublished: '2026-06-24',
    dateModified: '2026-11-30',
    dateLabel: '24 giugno 2026',
    readingMin: 4,
    cta: { service: 'preventivo', heading: "Vuoi una cifra sul tuo caso?", text: "Scrivimi due righe sulla tua attività, oppure fatti una stima da solo con il configuratore, in un minuto e senza impegno." },
    keywords: 'quanto costa un sito web, prezzi sito web, costo e-commerce, preventivo sito',
    faq: [
      {
        q: 'Un sito economico va bene per iniziare?',
        a: 'Per partire può bastare, ma un sito troppo economico spesso è lento, fragile e difficile da far crescere: il rischio è rifarlo dopo un anno e pagarlo due volte. Meglio una base solida, anche piccola.',
      },
      {
        q: 'Quanto costa mantenere il sito ogni anno?',
        a: 'Per un sito vetrina servono dominio e hosting; portali ed e-commerce costano di più perché richiedono un server. I costi annui sono nel listino, nella pagina servizi. La manutenzione è sempre facoltativa.',
      },
      {
        q: 'Meglio WordPress o su misura?',
        a: 'Dipende. Per un sito semplice WordPress può bastare e costa meno; il su misura conviene quando contano velocità, funzioni particolari o il collegamento al tuo gestionale.',
      },
    ],
  },
  {
    slug: 'wordpress-o-sito-su-misura',
    title: 'WordPress o sito su misura: quale conviene?',
    h1: 'WordPress o sito su misura: quale conviene davvero?',
    dek: 'Quando WordPress basta e quando conviene il su misura: costi, velocità, sicurezza e limiti, spiegati senza tecnicismi.',
    description:
      'WordPress o sito su misura per la tua attività? Un confronto onesto su costi, velocità, sicurezza e limiti, per scegliere quello che ti conviene davvero.',
    category: 'Guida · Scelte',
    crumb: 'WordPress o sito su misura',
    datePublished: '2026-06-24',
    dateModified: '2026-11-30',
    dateLabel: '24 giugno 2026',
    readingMin: 4,
    cta: { service: 'interventi', heading: "Non sai quale fa per te?", text: "Raccontami che attività hai: ti dico onestamente se ti basta WordPress o se conviene il su misura." },
    keywords: 'wordpress o sito su misura, sito custom, wordpress sicurezza, sito veloce',
    faq: [
      {
        q: 'WordPress è sicuro?',
        a: "Sì, se è aggiornato e usa pochi plugin affidabili. Essendo il sistema più usato al mondo è anche il più preso di mira, quindi gli aggiornamenti non vanno rimandati. Un sito su misura non ha plugin di terzi da aggiornare, ma va comunque curato nel tempo.",
      },
      {
        q: 'Ho già un sito WordPress: devo per forza rifarlo?',
        a: 'No. Se funziona e ti porta clienti, lo miglioriamo invece di rifarlo. Ha senso rifarlo solo quando ti costa più di quello che ti rende: è lento, ti dà problemi o ti blocca quando vuoi crescere.',
      },
    ],
  },
  {
    slug: 'sito-web-o-pagina-facebook',
    title: 'Sito web o pagina Facebook? Ti serve un sito',
    h1: 'Sito web o pagina Facebook? Perché alla tua attività serve un sito',
    dek: 'La pagina social è di chi te la ospita, il sito è tuo. Cosa cambia per farti trovare su Google, per la credibilità e per non perdere i contatti dei clienti.',
    description:
      'Basta la pagina Facebook o serve un sito? Differenze su visibilità su Google, credibilità e controllo dei tuoi dati, per chi ha una piccola attività.',
    category: 'Guida · Avvio',
    crumb: 'Sito o pagina Facebook',
    datePublished: '2026-06-24',
    dateModified: '2026-09-25',
    dateLabel: '24 giugno 2026',
    readingMin: 4,
    cta: { service: 'vetrina', heading: "Hai i social ma non il sito?", text: "Vediamo insieme cosa ti serve davvero: spesso basta poco per fare la differenza." },
    keywords: 'sito o pagina facebook, sito web piccola attività, pagina facebook azienda',
    faq: [
      {
        q: 'La pagina Facebook non basta?',
        a: 'Per parlare con chi già ti segue va benissimo. Ma non compare bene su Google quando qualcuno cerca il tuo servizio, e la pagina (con i suoi contatti) è di Meta, non tua: regole e visibilità le decidono loro. Il sito resta tuo e ti fa trovare.',
      },
      {
        q: 'Posso avere sia sito che social?',
        a: 'Sì, ed è la cosa migliore: il sito è la tua casa (sempre raggiungibile, tua), i social sono i canali da cui porti le persone al sito. Si rafforzano a vicenda.',
      },
    ],
  },
  {
    slug: 'farsi-trovare-su-google',
    title: 'Farsi trovare su Google: la guida pratica',
    h1: 'Farsi trovare su Google: la guida per piccole attività',
    dek: 'Profilo Google, posizionamento naturale e pubblicità: cosa sono, quanto costano e da dove conviene partire per farti trovare da chi cerca quello che offri.',
    description:
      'Come farsi trovare su Google con una piccola attività: Profilo Google, SEO e Google Ads spiegati semplici, con costi reali e da dove iniziare.',
    category: 'Guida · Google',
    crumb: 'Farsi trovare su Google',
    datePublished: '2026-06-24',
    dateModified: '2026-09-25',
    dateLabel: '24 giugno 2026',
    readingMin: 5,
    cta: { service: 'google', heading: "Vuoi capire cosa conviene a te?", text: "Dimmi che attività hai e che budget immagini: ti indico la strada più sensata, senza farti spendere dove non serve." },
    keywords: 'farsi trovare su google, profilo google, google ads piccole attività, seo locale',
    faq: [
      {
        q: 'Da dove conviene iniziare?',
        a: 'Dal Profilo Google (la scheda con mappa, orari e recensioni): è gratis, serve a tutti ed è spesso il passo più importante per le ricerche locali. Poi, se servono clienti subito, si affianca la pubblicità.',
      },
      {
        q: 'Quanto budget serve per la pubblicità?',
        a: 'Molte attività locali partono con ~10-15€ al giorno su Google Ads. Il budget è tuo, va direttamente a Google e lo decidi (e lo fermi) tu quando vuoi.', // check-prezzi: mercato
      },
    ],
  },
  {
    slug: 'sito-vetrina-cos-e-a-chi-serve',
    title: "Sito vetrina: cos'è e a chi serve",
    h1: "Sito vetrina: cos'è, a chi serve e cosa deve avere",
    dek: 'Il sito più semplice e più richiesto: cosa contiene, per quali attività è perfetto e quali elementi non possono mancare per trasformarlo in contatti veri.',
    description:
      "Cos'è un sito vetrina, a chi serve e cosa deve avere per portare contatti: pagine, mobile, Google e modulo contatti, spiegato per piccole attività.",
    category: 'Guida · Basi',
    crumb: "Sito vetrina: cos'è",
    datePublished: '2026-06-24',
    dateModified: '2026-11-30',
    dateLabel: '24 giugno 2026',
    readingMin: 4,
    cta: { service: 'vetrina', heading: "Ti serve un sito vetrina?", text: "Raccontami la tua attività: ti dico se ti basta un sito WordPress essenziale o se conviene il su misura." },
    keywords: "sito vetrina, cos'è un sito vetrina, sito vetrina prezzo, sito per piccola attività",
    faq: [
      {
        q: 'Quante pagine ha un sito vetrina?',
        a: 'Di solito poche e mirate: home, servizi, chi siamo, contatti e a volte una galleria. Contano più la chiarezza e i percorsi verso il contatto che il numero di pagine.',
      },
      {
        q: 'Un sito vetrina basta per farsi trovare su Google?',
        a: "È la base giusta: se fatto bene (veloce, mobile, testi chiari) aiuta molto. Per le ricerche locali si abbina al Profilo Google. La pubblicità è un passo successivo e facoltativo.",
      },
    ],
  },
  {
    slug: 'ai-per-fare-un-sito-web',
    title: "L'AI può farmi il sito da sola?",
    h1: "L'AI può farmi il sito da sola? Cosa cambia (e cosa no)",
    dek: "Generatori e ChatGPT sembrano fare tutto in un clic. Cosa fa bene l'AI, cosa non sa fare da sola e perché un sito che funziona ha ancora bisogno di una persona che sa cosa sta facendo.",
    description:
      "L'AI può farmi il sito? Cosa fa davvero l'intelligenza artificiale, cosa non fa da sola e perché per un sito veloce e sicuro serve ancora una persona.",
    category: 'Guida · Scelte',
    crumb: "L'AI mi fa il sito?",
    datePublished: '2026-09-16',
    dateModified: '2026-11-30',
    dateLabel: '16 settembre 2026',
    readingMin: 5,
    cta: { service: 'prototipo', heading: "Hai già uno strumento fatto con l'AI?", text: "Raccontami cosa fa: ti dico se basta metterlo in sicurezza o se conviene renderlo uno strumento affidabile." },
    keywords:
      "sito web con ai, farsi un sito con l'intelligenza artificiale, creare sito con chatgpt, l'ai sostituisce i programmatori",
    faq: [
      {
        q: 'Posso farmi il sito da solo con ChatGPT o un generatore AI?',
        a: "Puoi ottenere in fretta una bozza o un sito-template, e per un esperimento va bene. Il problema arriva dopo: un sito davvero veloce, sicuro, che si faccia trovare su Google e porti contatti richiede scelte e responsabilità che l'AI da sola non prende. Se l'hai già fatto, non buttarlo: si può partire da lì, verificarlo e renderlo solido.",
      },
      {
        q: "L'AI sostituirà i programmatori?",
        a: "Li rende più veloci, non li sostituisce. L'AI è un ottimo assistente (la uso anch'io per andare più spedito), ma qualcuno deve capire la tua attività, decidere cosa serve, collegare le cose e restare responsabile del risultato nel tempo.",
      },
      {
        q: "Un sito fatto con l'AI si posiziona su Google?",
        a: "Non per magia. Comparire su Google dipende da contenuti pensati per chi cerca, struttura corretta, velocità e collegamenti: cose da impostare con criterio. Un sito sfornato in automatico di solito parte svantaggiato proprio qui.",
      },
    ],
  },
  {
    slug: 'quando-rifare-il-sito-web',
    title: 'Sito vecchio: quando conviene rifarlo',
    h1: 'Il sito è vecchio: quando conviene rifarlo (e perché)',
    dek: 'I segnali che è ora di cambiare, cosa ti costa davvero tenere un sito datato e come rifarlo senza perdere i contenuti e le posizioni che hai già su Google.',
    description:
      'Quando conviene rifare il sito web? I segnali di un sito vecchio, quanto ti costa in clienti persi e come rifarlo senza perdere posizioni su Google.',
    category: 'Guida · Scelte',
    crumb: 'Quando rifare il sito',
    datePublished: '2026-09-16',
    dateModified: '2026-11-30',
    dateLabel: '16 settembre 2026',
    readingMin: 5,
    cta: { service: 'interventi', heading: "Il tuo sito è da rifare?", text: "Mandami il link: ti dico con onestà se basta un ritocco o se conviene rifarlo, cosa mantenere e quanto costa. Senza impegno." },
    keywords: 'quando rifare il sito, sito web vecchio, rifare sito web, restyling sito',
    faq: [
      {
        q: 'Ogni quanto va rifatto un sito?',
        a: "Non c'è una scadenza fissa: un sito fatto bene dura anni. In media si interviene ogni 3-5 anni, ma contano i segnali (lento, non si vede da telefono, non porta contatti), non l'età in sé.",
      },
      {
        q: 'Rifare il sito mi fa perdere le posizioni su Google?',
        a: 'Solo se fatto male. Con le giuste accortezze (stessi indirizzi delle pagine o reindirizzamenti corretti, contenuti mantenuti) il rifacimento non ti fa perdere posizioni, anzi spesso migliora perché il sito diventa più veloce e leggibile.',
      },
      {
        q: 'Meglio ritoccare o rifare da capo?',
        a: "Se le fondamenta sono buone e il problema è solo l'aspetto, a volte basta un restyling. Se il sito è lento, insicuro, non responsive o su tecnologia superata, ritoccarlo è mettere una pezza: conviene ripartire da una base solida e non rifarlo di nuovo tra un anno.",
      },
    ],
  },
];

export const ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(
  ARTICLES.map((a) => [a.slug, a]),
);
