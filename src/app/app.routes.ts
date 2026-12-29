import { Routes } from '@angular/router';
import { ARTICLE_BY_SLUG } from './core/blog.data';

const QUANTO_COSTA = ARTICLE_BY_SLUG['quanto-costa-un-sito-web'];
const MAGAZZINO_UNICO = ARTICLE_BY_SLUG['magazzino-unico-negozio-e-ecommerce'];
const WP_SU_MISURA = ARTICLE_BY_SLUG['wordpress-o-sito-su-misura'];
const SITO_O_FB = ARTICLE_BY_SLUG['sito-web-o-pagina-facebook'];
const TROVARE_GOOGLE = ARTICLE_BY_SLUG['farsi-trovare-su-google'];
const SITO_VETRINA = ARTICLE_BY_SLUG['sito-vetrina-cos-e-a-chi-serve'];
const COSTO_ECOMMERCE = ARTICLE_BY_SLUG['quanto-costa-un-ecommerce'];
const AI_SITO = ARTICLE_BY_SLUG['ai-per-fare-un-sito-web'];
const RIFARE_SITO = ARTICLE_BY_SLUG['quando-rifare-il-sito-web'];
const ACCESSIBILITA = ARTICLE_BY_SLUG['accessibilita-e-commerce-obbligo'];
const SITO_SENZA_RISCHI = ARTICLE_BY_SLUG['lavorare-sul-tuo-sito-senza-rischi'];
const STRUMENTO_AI = ARTICLE_BY_SLUG['strumento-fatto-con-ai-10-domande'];
const FAI_DA_TE = ARTICLE_BY_SLUG['fai-da-te-quando-basta'];
const SITO_PER_LEGGE = ARTICLE_BY_SLUG['cosa-deve-avere-un-sito-per-legge'];

export const routes: Routes = [
  {
    path: '',
    title: 'Siti web per artigiani e piccole attività · Alessio Pes',
    data: {
      pageName: 'home',
      description:
        'Siti e negozi online per artigiani e piccole attività: su misura o su WordPress, WooCommerce, Shopify. Ti consiglio quello che conviene, e il codice è tuo.',
    },
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'servizi',
    title: 'Prezzi siti web, e-commerce e software · Alessio Pes',
    data: {
      pageName: 'servizi e prezzi',
      description:
        'Quanto costa un sito web, un e-commerce o un intervento sul sito che hai già: su misura o su piattaforma, cosa include e prezzi chiari.',
    },
    loadComponent: () => import('./pages/servizi/servizi').then((m) => m.Servizi),
  },
  {
    path: 'progetti',
    title: 'Progetti · Alessio Pes',
    data: {
      pageName: 'progetti',
      description:
        'Progetti di Alessio Pes: il caso studio di un termoidraulico con sito e Google Ads, più due progetti personali e demo online e visitabili davvero.',
    },
    loadComponent: () => import('./pages/progetti/progetti').then((m) => m.Progetti),
  },
  {
    path: 'progetti/general-services-2013',
    title: 'Caso studio: sito e Google Ads idraulico · Alessio Pes',
    data: {
      pageName: 'caso studio General Services 2013',
      description:
        'Caso studio General Services 2013: sito vetrina su misura e Google Ads per un termoidraulico. Da dove partiva, cosa ho fatto e cosa è cambiato.',
    },
    loadComponent: () =>
      import('./pages/progetti/general-services-2013/general-services-2013').then((m) => m.GeneralServices2013),
  },
  {
    path: 'progetti/inviaggio',
    title: 'InViaggio, app per tour di gruppo · Alessio Pes',
    data: {
      pageName: 'progetto InViaggio',
      description:
        "InViaggio, l'app per agenzie e tour operator: programma, biglietti, ritrovi e avvisi del gruppo, anche offline, col nome dell'agenzia. Prova la demo.",
    },
    loadComponent: () => import('./pages/progetti/inviaggio/inviaggio').then((m) => m.InViaggio),
  },
  {
    path: 'blog',
    title: 'Guide e articoli · Alessio Pes',
    data: {
      pageName: 'guide',
      description:
        'Guide pratiche su siti web, costi e farsi trovare su Google, in parole semplici per artigiani e piccole attività. Niente fuffa, solo cose utili.',
    },
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'blog/quanto-costa-un-ecommerce',
    title: COSTO_ECOMMERCE.title + ' · Alessio Pes',
    data: { description: COSTO_ECOMMERCE.description, article: COSTO_ECOMMERCE },
    loadComponent: () =>
      import('./pages/blog/quanto-costa-un-ecommerce/quanto-costa-un-ecommerce').then(
        (m) => m.QuantoCostaUnEcommerce,
      ),
  },
  {
    path: 'blog/magazzino-unico-negozio-e-ecommerce',
    title: MAGAZZINO_UNICO.title + ' · Alessio Pes',
    data: { description: MAGAZZINO_UNICO.description, article: MAGAZZINO_UNICO },
    loadComponent: () =>
      import('./pages/blog/magazzino-unico-negozio-e-ecommerce/magazzino-unico-negozio-e-ecommerce').then(
        (m) => m.MagazzinoUnico,
      ),
  },
  {
    path: 'blog/quanto-costa-un-sito-web',
    title: QUANTO_COSTA.title + ' · Alessio Pes',
    data: { description: QUANTO_COSTA.description, article: QUANTO_COSTA },
    loadComponent: () =>
      import('./pages/blog/quanto-costa-un-sito-web/quanto-costa-un-sito-web').then(
        (m) => m.QuantoCostaUnSitoWeb,
      ),
  },
  {
    path: 'blog/wordpress-o-sito-su-misura',
    title: WP_SU_MISURA.title + ' · Alessio Pes',
    data: { description: WP_SU_MISURA.description, article: WP_SU_MISURA },
    loadComponent: () =>
      import('./pages/blog/wordpress-o-sito-su-misura/wordpress-o-sito-su-misura').then(
        (m) => m.WordpressOSitoSuMisura,
      ),
  },
  {
    path: 'blog/sito-web-o-pagina-facebook',
    title: SITO_O_FB.title + ' · Alessio Pes',
    data: { description: SITO_O_FB.description, article: SITO_O_FB },
    loadComponent: () =>
      import('./pages/blog/sito-web-o-pagina-facebook/sito-web-o-pagina-facebook').then(
        (m) => m.SitoWebOPaginaFacebook,
      ),
  },
  {
    path: 'blog/farsi-trovare-su-google',
    title: TROVARE_GOOGLE.title + ' · Alessio Pes',
    data: { description: TROVARE_GOOGLE.description, article: TROVARE_GOOGLE },
    loadComponent: () =>
      import('./pages/blog/farsi-trovare-su-google/farsi-trovare-su-google').then(
        (m) => m.FarsiTrovareSuGoogle,
      ),
  },
  {
    path: 'blog/sito-vetrina-cos-e-a-chi-serve',
    title: SITO_VETRINA.title + ' · Alessio Pes',
    data: { description: SITO_VETRINA.description, article: SITO_VETRINA },
    loadComponent: () =>
      import('./pages/blog/sito-vetrina-cos-e-a-chi-serve/sito-vetrina-cos-e-a-chi-serve').then(
        (m) => m.SitoVetrinaCosEAChiServe,
      ),
  },
  {
    path: 'blog/ai-per-fare-un-sito-web',
    title: AI_SITO.title + ' · Alessio Pes',
    data: { description: AI_SITO.description, article: AI_SITO },
    loadComponent: () =>
      import('./pages/blog/ai-per-fare-un-sito-web/ai-per-fare-un-sito-web').then(
        (m) => m.AiPerFareUnSito,
      ),
  },
  {
    path: 'blog/quando-rifare-il-sito-web',
    title: RIFARE_SITO.title + ' · Alessio Pes',
    data: { description: RIFARE_SITO.description, article: RIFARE_SITO },
    loadComponent: () =>
      import('./pages/blog/quando-rifare-il-sito-web/quando-rifare-il-sito-web').then(
        (m) => m.QuandoRifareIlSito,
      ),
  },
  {
    path: 'blog/cosa-deve-avere-un-sito-per-legge',
    title: SITO_PER_LEGGE.title + ' · Alessio Pes',
    data: { description: SITO_PER_LEGGE.description, article: SITO_PER_LEGGE },
    loadComponent: () =>
      import('./pages/blog/cosa-deve-avere-un-sito-per-legge/cosa-deve-avere-un-sito-per-legge').then(
        (m) => m.CosaDeveAvereUnSitoPerLegge,
      ),
  },
  {
    path: 'blog/fai-da-te-quando-basta',
    title: FAI_DA_TE.title + ' · Alessio Pes',
    data: { description: FAI_DA_TE.description, article: FAI_DA_TE },
    loadComponent: () =>
      import('./pages/blog/fai-da-te-quando-basta/fai-da-te-quando-basta').then((m) => m.FaiDaTeQuandoBasta),
  },
  {
    path: 'blog/strumento-fatto-con-ai-10-domande',
    title: STRUMENTO_AI.title + ' · Alessio Pes',
    data: { description: STRUMENTO_AI.description, article: STRUMENTO_AI },
    loadComponent: () =>
      import('./pages/blog/strumento-fatto-con-ai-10-domande/strumento-fatto-con-ai-10-domande').then(
        (m) => m.StrumentoFattoConAi,
      ),
  },
  {
    path: 'blog/lavorare-sul-tuo-sito-senza-rischi',
    title: SITO_SENZA_RISCHI.title + ' · Alessio Pes',
    data: { description: SITO_SENZA_RISCHI.description, article: SITO_SENZA_RISCHI },
    loadComponent: () =>
      import('./pages/blog/lavorare-sul-tuo-sito-senza-rischi/lavorare-sul-tuo-sito-senza-rischi').then(
        (m) => m.LavorareSulTuoSito,
      ),
  },
  {
    path: 'blog/accessibilita-e-commerce-obbligo',
    title: ACCESSIBILITA.title + ' · Alessio Pes',
    data: { description: ACCESSIBILITA.description, article: ACCESSIBILITA },
    loadComponent: () =>
      import('./pages/blog/accessibilita-e-commerce-obbligo/accessibilita-e-commerce-obbligo').then(
        (m) => m.AccessibilitaEcommerce,
      ),
  },
  {
    path: 'chi-sono',
    title: 'Chi sono · Alessio Pes',
    data: {
      pageName: 'chi sono',
      description:
        'Sono Alessio Pes, sviluppatore full-stack: aiuto artigiani e piccole attività con siti, negozi online e strumenti digitali, su misura o su piattaforma.',
    },
    loadComponent: () => import('./pages/chi-sono/chi-sono').then((m) => m.ChiSono),
  },
  {
    path: 'preventivo',
    title: 'Preventivo sito web online e gratis · Alessio Pes',
    data: {
      pageName: 'preventivo',
      description:
        'Calcola online il preventivo del tuo sito web in un minuto: scegli cosa ti serve e hai una stima chiara, gratis e senza impegno, da mandarmi su WhatsApp.',
    },
    loadComponent: () => import('./pages/preventivo/preventivo').then((m) => m.Preventivo),
  },
  {
    path: 'google',
    title: 'Farsi trovare su Google: Profilo e Google Ads · Alessio Pes',
    data: {
      pageName: 'farsi trovare su Google',
      description:
        'Farsi trovare su Google con Profilo Google, Google Ads e Local Services Ads: come funzionano, quanto costano e da dove conviene partire per la tua zona.',
    },
    loadComponent: () => import('./pages/google/google').then((m) => m.Google),
  },
  {
    path: 'faq',
    title: 'Domande frequenti · Alessio Pes',
    data: {
      pageName: 'domande frequenti',
      description:
        'Tutte le risposte su prezzi, tempi, pagamenti, proprietà del sito e assistenza. Quello che vuoi sapere prima ancora di scrivermi.',
    },
    loadComponent: () => import('./pages/faq/faq').then((m) => m.Faq),
  },
  {
    path: 'contatti',
    title: 'Contatti · Alessio Pes',
    data: {
      pageName: 'contatti',
      description:
        'Scrivimi su WhatsApp o via email e raccontami la tua attività: ti rispondo con un\'idea concreta, tempi e prezzo, di solito in giornata.',
    },
    loadComponent: () => import('./pages/contatti/contatti').then((m) => m.Contatti),
  },
  {
    path: 'privacy',
    title: 'Privacy & cookie · Alessio Pes',
    data: {
      pageName: 'privacy',
      description:
        'Informativa privacy e cookie di Alessio Pes: quali dati tratto, come e i tuoi diritti. Solo cookie tecnici e statistiche anonime, nessuna profilazione.',
    },
    loadComponent: () => import('./pages/privacy/privacy').then((m) => m.Privacy),
  },
  {
    path: '**',
    title: 'Pagina non trovata · Alessio Pes',
    data: {
      pageName: 'pagina non trovata',
      description:
        'La pagina che cerchi non esiste o è stata spostata. Torna alla home o esplora servizi, preventivo e contatti.',
    },
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
