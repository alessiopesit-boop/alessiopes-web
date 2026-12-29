# alessiopes-web

Sito personale di Alessio Pes (servizi web per PMI/P.IVA) realizzato in **Angular** con
**prerendering statico (SSG)**. Nessun CMS, nessun backend.

## Stack

- Angular 22, componenti standalone, routing con `loadComponent` (un chunk per pagina)
- Prerendering statico: `angular.json` -> `outputMode: "static"`, build in `dist/alessiopes-web/browser`
- Design system in CSS globale: `src/styles.css` (token, temi dark/light, tutte le classi del design)
- Tema dark default + toggle light persistente (`ThemeService`, `localStorage` chiave `ap-theme`)
- Deploy: GitHub Pages via GitHub Actions
- Versioning: release-please (tipo `node`, legge `package.json`)
- Branch principale: `main`

## Struttura

- `src/app/app.ts` / `app.html` - shell: `<app-nav>`, `<router-outlet>`, `<app-footer>`, `<app-cookie-banner>`, `<app-page-loader>` + il FAB WhatsApp (solo mobile)
- `src/app/app.routes.ts` - route: ogni rotta ha `title` e `data.description` (usati dal `SeoService`).
- `src/app/core/` - `ThemeService`, `SeoService` (meta/OG/canonical per pagina), `RevealDirective` (`.reveal` on-scroll), `ContactService` (numero WhatsApp unico, `waHref()`, messaggi precompilati, contesto pagina), `services.data.ts` (registro `SERVICES`: nome + ancora di ogni servizio), `TrackService` (ping cookieless), `faq-anim.ts` (apertura e chiusura animate di tutte le FAQ `.faq details`, un solo listener avviato in `app.ts`)
- `src/app/shared/` - `Nav` (+ hamburger mobile), `Footer`, `CookieBanner`, `PageLoader` (4 quadrati),
  `ParticleNetwork` (direttiva su `canvas[appParticleNetwork]`, in pausa fuori schermo), `Terminal` (direttiva `[appTerminal]`),
  `ImageSlot` (selettore `image-slot`, placeholder statico, niente drag&drop in questo MVP), `WaCta` (`<app-wa-cta>`, CTA WhatsApp unica: vedi sotto), `Crumbs` (`<app-crumbs current="…" />`, breadcrumb unico: un genitore a pillola con freccia, di default Home, e la pagina attuale; in cima a ogni `.page-head` e `.art-head`, negli articoli il genitore è Guide e il testo è `crumb` del registro. Ogni nuova pagina lo mette prima del kicker)
- `src/app/pages/` - una cartella per pagina: `home`, `servizi`, `progetti` (con `progetti/general-services-2013`), `chi-sono`, `preventivo`, `google`, `faq`, `contatti`, `privacy`, `not-found`
- `src/fonts/` - font self-hosted (JetBrains Mono, Space Grotesk; `@font-face` in `styles.css`). Usano `font-display: optional` (non `swap`) per evitare il layout shift / CLS: su rete lenta il font puo' non comparire alla prima visita (poi e' in cache), ma non c'e' mai ricomposizione del testo. Non rimetterli a `swap`.

Gli effetti che toccano DOM/`window`/canvas girano solo lato browser (`afterNextRender`), per non rompere il prerender.

## Logo e icone

Logo "concept B" (terminale, font JetBrains Mono, accento cyan = token `--accent-2`):
- **Compact `>_`**: tile quadrata in `nav` (classe `.logo .mark` + `.gt` per il `>`). È anche la **favicon** (`public/favicon.svg`, tracciati vettoriali, niente dipendenza da font) e le icone PWA/Apple `public/icon-180|192|512.png`.
- **Extended `> alessiopes.it`** animato (cursore lampeggiante): nel **footer** (classi `.logo-term`/`.gt`/`.wm`/`.dot`/`.caret`, keyframe `blink`, disattivato con `prefers-reduced-motion`).
- **Rigenerare i PNG**: `npm i sharp --no-save && node scripts/gen-icons.mjs` (sharp non resta nei deps; i PNG generati vanno committati). Per cambiare il logo, aggiorna sia `favicon.svg` sia l'SVG dentro `scripts/gen-icons.mjs`.
- **Social card** `public/og-image.png` (1200x630): rigenerabile con `npm i @resvg/resvg-js wawoff2 --no-save && node scripts/gen-og.mjs` (decomprime i font `.woff2` del sito in TTF e renderizza l'SVG col brand). Aggiornala se cambi logo o tagline.

## Numeri e indici (convenzione design)

Le famiglie di "numeretti" hanno un senso: contatori di sezione `01` (accent, senza slash), indici card `/01 · …` (con slash, è la vibe "terminale", voluta come elemento che spezza), step/ordinali `01`. Le garanzie in `/servizi` (blocco "Prezzi chiari e garanzie", `.pledges`: 4 voci in griglia 2×2 senza riquadri) usano icone a tratto SVG a sinistra del testo, non numeri. Il confronto `#confronto` è a due colonne (`.vs`: su misura / su piattaforma, vantaggi ✓ e limite –) più la fascia comune `.vs-both`.

## CI/CD

Niente ambiente di staging: si testa **in locale** (`npm start`). La **produzione** (`alessiopes.it`) si aggiorna **solo a un rilascio**.

**Push su `main`** - nessun deploy (solo integrazione + test locale).

**Release PR**: release-please la apre/aggiorna a ogni push su `main`; si mergia **a mano** (niente auto-merge: il workflow `auto-merge-release.yml` è stato rimosso il 2026-11-30 perché non scattava mai). È il cancello prima della produzione.

**Release pubblicata** (da release-please) - build + deploy su GitHub Pages (custom domain `alessiopes.it`). C'è anche `workflow_dispatch` per un deploy manuale d'emergenza.
Il workflow `deploy.yml`: `npm ci` -> `npm run build -- --base-href=/` -> copia `index.csr.html` in `404.html` -> `.nojekyll` -> upload di `dist/alessiopes-web/browser`. Il custom domain + HTTPS sono impostati in *Settings > Pages*; `public/CNAME` contiene `alessiopes.it`.

### Dominio ed email (acquisto)

Dominio `alessiopes.it` registrato su **Tophost**, pacchetto *Topname* (rinnovo **~6€/anno**). Include: dominio `.it`, 1GB di hosting (non usato: il sito sta su GitHub Pages) e **1 casella email** (`ciao@alessiopes.it`).

### Secrets GitHub da configurare

| Secret | Descrizione |
|--------|-------------|
| `RELEASE_PLEASE_TOKEN` | Fine-grained PAT con permessi Contents + Pull requests (write) sul repo |

### Setup una-tantum

1. Settings > Branches > Default branch: `main`
2. Settings > Pages > Source: **GitHub Actions**
3. Aggiungere il secret `RELEASE_PLEASE_TOKEN`

### Monitoraggio uptime

**UptimeRobot** (piano free) controlla che il sito sia online: 2 monitor su `https://alessiopes.it`, ogni 5 minuti, con alert via email.
- **HTTP(s)**: il sito risponde.
- **Keyword** "Alessio Pes": la pagina contiene ancora il testo atteso (becca il caso "risponde 200 ma è rotta/vuota").

Niente status page pubblica (inutile per un sito-vetrina). Config fuori dal repo, sul cruscotto UptimeRobot.

## Comandi locali

```bash
npm install
npm start        # dev server (http://localhost:4200)
npm run build    # build produzione + prerender
npm run audit    # Lighthouse su TUTTE le pagine prerenderizzate (vedi sotto)
npm run check-prezzi  # cifre in euro fuori dal listino (vedi "Prezzi")
```

### Audit Lighthouse (`npm run audit`)

`scripts/audit.mjs` builda la produzione, serve `dist/.../browser` e gira Lighthouse (Chrome/Edge headless, `lighthouse` in devDependencies) su **tutte** le rotte prerenderizzate (le scopre da solo cercando gli `index.html`, quindi resta in sync da sé). Stampa una tabella con i 4 punteggi + LCP/CLS/TBT per pagina.

- **Gate (esce 1)**: solo le categorie **deterministiche** A11y / Best Practices / SEO < 100. Sono riproducibili e indipendenti dalla macchina. L'audit blocca il beacon Cloudflare Analytics (`blockedUrlPatterns`): su `localhost:<porta>` fallisce il CORS e i suoi errori in console abbassavano Best Practices a 96 solo in locale (in produzione è 100).
- **Performance**: mostrata ma **informativa**, marker `⚠`. In locale Lighthouse simula CPU 4x + 4G lento e risente del carico della macchina: il valore assoluto **non** è comparabile a PageSpeed Insights (infra Google), che resta l'autorità sulla performance.
- Flag: `--no-build` (salta la build), `--detail` (elenca gli audit falliti per pagina), oppure passa rotte specifiche (`npm run audit -- /preventivo /servizi`).

## SEO

- `SeoService` (`core/seo.service.ts`) imposta `description`, Open Graph, Twitter e `canonical` per pagina; la description di ogni pagina sta in `data.description` della rotta.
- Tag fissi (og:image, og:site_name, JSON-LD `ProfessionalService` + `Person`) in `index.html`. Il `ProfessionalService` (`@id` `#business`) e la `Person` (`@id` `#alessio`, E-E-A-T: `jobTitle`, `knowsAbout`, `sameAs` Trustpilot/GitHub, `hasCredential`) sono collegati via `@id` (`founder`/`worksFor`). `robots.txt`, `sitemap.xml` e `og-image.png` (1200x630) in `public/`.

- **Dominio cablato**: l'origine `https://alessiopes.it` è hardcoded in `seo.service.ts`, `index.html`, `sitemap.xml`, `robots.txt`. Se cambia il dominio, aggiornarli.
- **Slash finale = forma canonica**: GitHub Pages serve ogni rotta come directory (`/privacy` -> `/privacy/index.html`) e fa un **301 verso lo slash finale**. Perciò `canonical`, `og:url` (`seo.service.ts`), le `<loc>` in `sitemap.xml` e le URL interne nel JSON-LD (breadcrumb, author) devono avere lo **slash finale** (tranne la root `/`), così combaciano con la URL che risponde 200 ed evitano il report "Pagina con reindirizzamento" in Search Console.

### Certificazioni

Le certificazioni sono sfruttate come prova di competenza in più punti allineati: JSON-LD `hasCredential` sulla `Person` (`index.html`); blocco "Certificazioni" in `chi-sono.html` (le due con badge = **logo webp** in `public/certs/`, `.cert` cliccabili; la Semrush come **riga testo** `.cert-more` sotto i badge, perché non ha un badge dedicato); tocchi inline in `servizi.html` ("basi certificate in cybersecurity" nella card *Più sicuro*; "certificato Google Ads" nella card *La gestione*), nella pagina `/google` (card *La gestione* + nota "certificato in Local SEO") e una riga con i due badge in `footer.html`. Le parole-link usano la classe `.ulink` (hover accent) e puntano alla **verifica ufficiale** (Skillshop/Credly/PDF Semrush). Stili badge/link in `styles.css` sezione "Certificazioni". I file sorgente (PDF + PNG originali) stanno **fuori dal repo**, in `A:\dev\_business\certificazioni\` (privati); nel repo solo i loghi webp ridotti.

Attuali:
- **Google Ads sulla rete di ricerca** (Google, Skillshop): emessa 25/09/2026, **scade 25/09/2027**. `expires` **non** è dichiarato nello schema per scelta, ma la certificazione scade davvero. ⚠️ Verso 09/2027 va rinnovata (rifai il test, aggiorna `validFrom`/URL) oppure **rimossa** da: `hasCredential` (index.html), blocco `chi-sono`, tocchi in `servizi`/`google`, riga footer. Non mostrarla come attuale se scaduta.
- **Introduction to Cybersecurity** (Cisco Networking Academy, Credly): completamento corso + esame finale, **entry level**, senza scadenza. Presentala come tale (frasi tipo "basi certificate in cybersecurity"), mai come certificazione professionale d'esame o conformità formale.
- **Local SEO Essentials with Semrush** (Semrush Academy): certificazione **con esame** (non solo completamento corso), **scade 24/09/2027**. Niente badge dedicato -> solo testo + link al PDF ufficiale. ⚠️ Verso 09/2027 rinnovare o **rimuovere** da `hasCredential`, riga `.cert-more` in chi-sono e nota su `/google`. `expires` non dichiarato nello schema (coerente con la Google Ads).

### Analytics

- **Cloudflare Web Analytics** (cookieless, niente profilazione): beacon `static.cloudflareinsights.com/beacon.min.js` con `data-cf-beacon` token, in fondo al `<body>` di `index.html`. Modalità JS-beacon (nessun proxy/cambio DNS: il sito resta su GitHub Pages). I dati compaiono nella dashboard Cloudflare solo dopo che la versione col beacon è online.
- Essendo senza cookie e senza profilazione, non è dietro consenso: è solo **dichiarato** nella pagina `/privacy` (sezione 3) e accennato nel `CookieBanner`. Se in futuro aggiungi strumenti con cookie/profilazione (es. Google Analytics, pixel), allora servirà il gating dietro consenso.
- **Click WhatsApp**: vedi "CTA WhatsApp e tracciamento click".
- **Tracking link di campagna** (`core/track.service.ts`): per l'outreach uso link personalizzati `alessiopes.it/?c=<id>`. Al caricamento (solo browser) `TrackService.init()` legge `?c=`, manda un ping cookieless (una `Image()`) a un **Cloudflare Worker** che notifica su Telegram "chi ha aperto", poi ripulisce l'URL dal parametro. Nessun cookie, niente se manca `?c`. L'URL del Worker sta nella costante `TRACK_ENDPOINT` (vuota = disattivato). Dichiarato in `/privacy` (sezione 3). Codice/guida del Worker fuori dal repo (privato). NB: Apps Script scartato perche' non serve richieste anonime.

### Regole per ogni nuova pagina/contenuto (blog/guide compresi)

Da rispettare sempre, per non rovinare la SEO e l'accessibilità:

1. **Una sola `<h1>` per pagina**, poi heading **senza salti** (`h1` -> `h2` -> `h3`, mai `h2` -> `h4`). Lighthouse penalizza i salti.
2. **`title` e `data.description` univoci** su ogni rotta (`app.routes.ts`): li legge il `SeoService`. Title entro 60 caratteri **compreso il suffisso " · Alessio Pes"** (negli articoli il `title` del registro resta quindi entro ~46), description entro 155, con le parole che la gente cerca davvero (una keyword principale per pagina).
3. **Aggiungi la nuova rotta a `public/sitemap.xml`** (e, se serve, a `robots.txt`).
4. **Link interni** tra pagine correlate, con testo descrittivo (no "clicca qui").
5. **Immagini**: `alt` sensato, formato **WebP**, **dimensioni esplicite** (`width`/`height` anti-CLS), `loading="lazy"` sotto la piega.
6. **Contrasto testo >= 4.5:1** (i token `--text`/`--muted` ok; `--faint` è già al limite, non scendere oltre).
6b. **Leggibilità**: niente testo sotto **12.5px** (pavimento dei label mono in `styles.css`). Sotto i 12px Lighthouse mobile segnala "font troppo piccolo"; restano sotto solo i glifi decorativi (es. il `◆` del ticker), non il testo. I testi descrittivi (card, step, FAQ, recensioni, articoli) stanno a **15-16px**, mai sotto i 14.5px. **Gerarchia a tre livelli** (blocco "GERARCHIA TESTI" in fondo a `styles.css`): 1) etichette in mono 12.5px maiuscolo spaziato, solo 1-3 parole; 2) informazioni secondarie (note, date, valori nelle card, indice, footer) in sans 14.5-15px `--muted`; 3) corpo sans 15.5-17px. Il mono resta per etichette, numeri, prezzi e bottoni, mai per frasi da leggere.
7. **Per gli articoli blog**: URL pulito (`/blog/<slug>`), JSON-LD `Article`+`Breadcrumb`(+`FAQPage`), `canonical` corretto. Contenuto che risponde a una ricerca reale, non keyword stuffing.

## Blog / Guide

**Scopo**: ogni articolo/guida serve a fare **SEO e portare traffico organico** verso i servizi. Strategia: **evergreen ad alta intenzione** (cosa cercano davvero le piccole attività: "quanto costa un sito", "WordPress o su misura", "sito o pagina Facebook", "farsi trovare su Google"), **non** contenuti trending/news (traffico che non converte e decade). L'**anno nel titolo** (es. "...nel 2026") si usa **solo** dove l'anno conta davvero (guide-prezzo) ed è un **refresh manuale annuale** (aggiorni numeri + `dateModified`), mai automatico (su SSG sarebbe congelato o ingannevole). Ogni articolo deve avere **link interni** alle pagine che convertono (`/preventivo`, `/servizi`, `/google`).

**Come funziona**:
- Registro unico in `core/blog.data.ts` (`ARTICLES`): slug, title, h1, dek, description, categoria, date, FAQ, ecc. Alimenta indice, rotte, "correlate", JSON-LD e sitemap.
- CTA: `cta` nel registro guida il box a metà (servizio, titolo, testo); `cta.end` (facoltativo) dà al box finale servizio e testo propri, altrimenti testo standard e stesso servizio.
- `shared/article/` (`<app-article slug="...">`): layout condiviso (header, **indice/TOC auto**, **tempo di lettura** e **barra di lettura** lato browser, box autore, correlate, CTA). Ogni articolo proietta dentro la `.prose` **solo i blocchi che gli servono** (vedi [[blog-template]]): `lead`, `takeaways`, `callout tip|warn|note`, `art-table`, `pullquote`, `art-steps`, `faq art-faq`. **Niente `inline-cta` a mano**: le CTA le mette il layout (vedi sotto). Il box CTA (`.wa-box`) ha testo sopra e, sotto, bottone WhatsApp e link al servizio sulla stessa riga (su mobile uno sotto l'altro). Stili in `styles.css` (sezione BLOG / GUIDE). I numeri delle sezioni (`h2 > .num`) seguono la convenzione home (vedi "Numeri e indici"): su mobile grandi quanto il titolo, sulla prima riga. Su mobile l'indice "In questa guida" diventa un box in cima e tra le sezioni compaiono separatori hairline come nel resto del sito.
- SEO articolo: il `SeoService` legge `data.article` dalla rotta e genera og:type=article, `article:*` e il JSON-LD `Article`+`BreadcrumbList`(+`FAQPage`). Le FAQ visibili devono combaciare 1:1 con quelle nel registro.

**Prezzi negli articoli**: negli articoli non compaiono mai i miei prezzi, né esatti né arrotondati. Solo fasce di mercato dichiarate come tali, marcate per lo script check-prezzi, con link al listino in /servizi. Le cifre di mercato o di terzi (fasce di mercato, budget Ads, dominio+hosting pagato al fornitore, dati del caso studio) si marcano con `data-mercato` nell'HTML e con `// check-prezzi: mercato` nelle stringhe TS (es. FAQ del registro). Nelle FAQ i costi annui non si scrivono: "I costi annui sono nel listino" con link. Le guide "quanto costa" hanno la nota "Stime di mercato indicative" e il box "I miei prezzi aggiornati" (→ `/servizi` + `/preventivo`). Mai cifre precise di mercato senza una fonte verificata. `npm run check-prezzi` gira in `prebuild`: una cifra non marcata fuori dal listino blocca build e deploy.

**CTA WhatsApp negli articoli (automatiche, anche per quelli futuri)**: il layout `shared/article/` mette un **box a metà** (lato browser si sposta prima dell'`h2` di primo livello più vicino al 50% del testo, quindi mai dentro un elenco; esclusa la prima sezione e le FAQ) e un **box finale**. Per fissare il box a metà prima di una sezione precisa, metti l'attributo `data-cta-before` sul suo `<h2>` (es. `strumento-fatto-con-ai-10-domande`, subito dopo la checklist); negli altri articoli resta automatico. Il testo WhatsApp precompilato usa da solo il `title` dell'articolo. Ogni voce di `ARTICLES` può avere `cta: { service, heading, text }` (servizio collegato dal registro `SERVICES` + testo del box a metà); senza, valgono i default.

**Data di aggiornamento**: se `dateModified` > `datePublished` l'header mostra "aggiornato il …". Quando tocchi davvero un articolo aggiorna `dateModified` e la `<lastmod>` in `public/sitemap.xml` (tutte le URL hanno `<lastmod>`).

**Aggiungere un articolo**: 1) voce in `ARTICLES`; 2) componente in `pages/blog/<slug>/` con `<app-article slug="...">` e la prose; 3) rotta in `app.routes.ts` (`data: { description, article }`); 4) URL in `public/sitemap.xml`.

## CTA WhatsApp e tracciamento click

- **Un solo punto**: `ContactService` (`core/contact.service.ts`) ha il numero (`WHATSAPP`), `waHref(text)` (codifica con `encodeURIComponent`, accenti e « » compresi) e i messaggi `waMsg`: articoli "ho letto l'articolo «titolo»…", servizi "mi interessa: <nome>…", altre pagine "ho visto il tuo sito (pagina: <data.pageName>)…". Mai scrivere link `wa.me` a mano.
- `<app-wa-cta>`: `variant="box"` (articoli) o `"btn"`; `service="<id>"` prende il nome da `SERVICES`; `source` = posizione per il tracking. Nelle card di `/servizi` e `/google` c'è sotto il bottone principale; per verifica, prototipo e interventi è il bottone principale. FAB, footer, contatti e box autore usano il contesto della pagina (`ContactService.pageMsg`). Il preventivo tiene il suo messaggio col riepilogo del configuratore e accetta `?tipo=<id>` e `?google=profilo|ads|lsa` per preselezionare le voci. Per le due verifiche (`verifica`, `accessibilita`) le domande "Google" e "Da dove partiamo" sono nascoste e restano fuori dal riepilogo. Ogni rotta non-articolo ha `data.pageName`.
- **Tracking**: ogni click manda un ping cookieless (`TrackService.event('wa', source)` -> `?e=wa&p=<pagina>&src=<posizione>`) al Worker `ap-track`, che notifica su Telegram. Codice v2 del Worker e istruzioni nella guida privata `A:\dev\_business\tracking-cloudflare-worker.md`. Dichiarato in `/privacy` (sezione 3). Cloudflare Web Analytics non supporta eventi.

**Regole interne per lavorare sui siti dei clienti con Claude Code**: `A:\dev\_business\regole-lavoro-siti-clienti.md` (fuori dal repo, che è pubblico; l'articolo `lavorare-sul-tuo-sito-senza-rischi` non deve promettere nulla che quel file non preveda).

## Posizionamento e tono (copy)

Deciso il 2026-11-30 (sostituisce quello del 2026-07-14): **verticale sul cliente, orizzontale sulla tecnologia**.

- **Target**: **artigiani, impiantisti, piccole attività e negozi locali** (hero, footer, meta, JSON-LD, `DEFAULT_DESC`, bio autore). E-commerce headless, gestionale e app restano "per chi ha già volumi o esigenze particolari".
- **Tecnologia**: su misura (offerta di punta: più veloce, più sicura, scala meglio, codice del cliente, costa di più) **oppure** le piattaforme che il cliente ha già o che gli bastano: **WordPress, WooCommerce, Shopify** (solo queste tre, poi "o quello che hai già"). **Wix NO**: non nominarlo da nessuna parte. Più gli strumenti che il cliente si è costruito da solo con l'AI.
- **Messaggio**: "Ti consiglio quello che ti conviene, anche quando costa meno." Il confronto su misura/piattaforma è **onesto** (sezione `#confronto` in `servizi.html`): mai denigrare piattaforme o altri professionisti (niente "WordPress il più attaccato al mondo", "template uguali a mille altri", "non sono un'agenzia"). Il concetto "parli sempre con me, una persona sola" resta.
- **Prezzo sul valore**, non "costo meno di un'agenzia". La trasparenza (forfettario, prezzo bloccato) resta.
- **Paletti di onestà (MAI violare)**: niente statistiche inventate ("converte il doppio", "+50% utenti"), niente "100/100 PageSpeed" come promessa (la performance non è garantita, vedi `npm run audit`), niente "impossibile da hackerare" o "niente falle" (i prodotti dinamici hanno DB/server veri), niente "hosting gratis" (dominio e hosting sono a nome del cliente e li paga direttamente al fornitore; il primo anno è incluso solo nel sito vetrina), niente strumenti che non usi (Strapi/Sanity/CMS headless, Wix). Si alza il tetto con **competenza reale + demo**, non gonfiando un curriculum.
- **Less is more (stile dei testi)**: frasi corte, poche parole, una cosa per riga. Elenchi puntati al posto dei paragrafi lunghi, con le parole chiave in **grassetto** per leggere a colpo d'occhio. Niente diciture ripetute (es. "riferito dal titolare" su ogni numero): la fonte dei dati sta in un commento HTML, in pagina resta solo il dato. Testi leggibili: corpo dei contenuti almeno ~15-16px, mai paragrafi da 13-14px. Vale per pagine, card, casi studio e anche per preventivi e documenti per i clienti.
- **Zona**: Il sito non indica dove lavoro: solo online in tutta Italia. Nessuna città, comune, zona o indirizzo in pagine, articoli, meta, JSON-LD (`areaServed` = Paese "Italia") o testi WhatsApp; niente Profilo Google e niente pagine per città. Testo di riferimento: "Lavoro online: seguo attività e aziende in tutta Italia, con videochiamate, WhatsApp ed email." (in `chi-sono`, nella fascia CTA della home e, abbreviato, nel footer). Le zone del caso studio General Services sono dell'azienda, non mie.
- **Eccezione blog**: le guide di base (costi, vetrina, Facebook, Google) restano tarate su "piccola attività" di proposito (intento di ricerca SEO locale): non allargarle. Dal 2026-10-30 il blog ospita anche guide **per PMI strutturate / e-commerce** (fascia alta, es. `accessibilita-e-commerce-obbligo` sull'EAA): lì il target è l'azienda, non la micro-attività. Le guide normative non danno cifre di sanzioni non verificate e rimandano a un consulente legale per il caso specifico.

## Prezzi

- **Proprietà (regola fissa, dal 2026-11-30)**: alla consegna il cliente riceve **codice sorgente, dominio, contenuti e dati**, per tutti i prodotti su misura (siti, e-commerce, gestionale, app). Su piattaforma (es. Shopify) l'account è intestato al cliente. Dominio e hosting sono a nome del cliente, pagati direttamente al fornitore (costi indicativi, "dipende dal fornitore"); il primo anno è incluso solo per il vetrina. La manutenzione resta facoltativa. Mai più "il codice resta mio". **Eccezione: InViaggio**, che è un servizio gestito e non un prodotto consegnato: l'agenzia non riceve il codice (ospito e aggiorno io l'app), riceve i suoi dati, che si cancellano da soli alla scadenza scelta.

- **Listino** (`servizi.html`, dal 2026-11-30 in **tre gruppi**, in quest'ordine; **importi solo in `prezzi.ts`**, qui non si ripetono):
  1. **Parti da qui** (`#parti-da-qui`): verifica strumenti digitali e AI `#verifica` (prezzo fisso, consegna 5 giorni lavorativi, include fino a 1 ora di sistemazioni urgenti, "non sostituisce un consulente legale o fiscale"); verifica accessibilità e-commerce `#accessibilita` (prezzo fisso, fino a 6 modelli di pagina, consegna 7 giorni lavorativi, WCAG 2.1 AA, "Non è una certificazione e non sostituisce una consulenza legale"; correzioni con il pacchetto ore o a preventivo); da prototipo AI a strumento affidabile `#prototipo`; interventi su un sito esistente `#interventi` (pacchetto 3 ore, ore valide 6 mesi). Nessun canone per questi quattro. **Niente ore nei testi** (pagine, articoli, configuratore): il cliente vede cosa ottiene e quanto paga, non il tempo che impiego (le 3 ore del pacchetto e l'ora di urgenze della verifica restano solo regole interne). Si scrive "a pacchetto", "comprese nel prezzo", "ti dico prima quanto costa".
  2. **Siti e negozi** (`#siti-e-negozi`): Sito WordPress essenziale `#wordpress` (fino a 5 pagine); vetrina su misura `#vetrina`; sito con area riservata `#gestionale`; negozio Shopify/WooCommerce `#negozio` (abbonamento Shopify pagato dal cliente a Shopify, oppure hosting Woo); e-commerce headless / su misura completo `#ecommerce` (per chi ha già volumi o esigenze particolari).
  3. **Software su misura** (`#software-su-misura`): gestionale `#software`, app mobile `#app`.
  **Layout**: "Parti da qui" è un elenco di righe che si aprono (`.acc`, una aperta alla volta, animata in apertura e chiusura; il pannello resta nel DOM e un link con ancora, es. `/servizi#verifica`, apre la riga: elenco `ROWS` in `servizi.ts`); in "Siti e negozi" il vetrina è la card grande a tutta larghezza (`.price.featured`), gli altri quattro in griglia 2 colonne (`.pgrid > .price.pc`); "Software su misura" in griglia. Manutenzione: 3 mesi inclusi per tutti i prodotti con canone. Costi di terzi (hosting, server, abbonamenti) sempre **indicativi**, a nome del cliente, pagati direttamente al fornitore.
- **Dove vivono i prezzi**: **un solo file, `src/app/core/prezzi.ts`** ("Unica fonte dei prezzi. Modifica qui, non nelle pagine."): listino `LISTINO`/`P` (id, nome, gruppo, prezzo, tipo `fisso|da`, canone mensile, manutenzione inclusa, consegna, ancora, pagina, costo annuo di terzi, note, visibile), più `GOOGLE_ADS_OLTRE`, `ORA` (tariffa oraria di riferimento), `PAGINE` (pagine extra) e `ADDON` (funzioni extra, solo configuratore). Lo leggono `servizi.html` e `google.html` (via `P`, `eur()`, `prezzoLabel()`, `annuoLabel()` esposti dai componenti), `preventivo.ts` (helper `t()`/`g()`) e il JSON-LD `hasOfferCatalog`, generato dal `SeoService` (`#ld-offers`, collegato al `ProfessionalService` di `index.html` via `@id`). Per cambiare un prezzo: modifica `prezzi.ts`, poi `npm run build`. La **home** non mostra prezzi, solo "Vedi prezzi →" verso l'ancora giusta. `npm run check-prezzi` (`scripts/check-prezzi.mjs`) elenca le cifre in euro fuori da `prezzi.ts`, `/servizi`, `/google`, `/preventivo`; gira in `prebuild`, quindi blocca build e deploy; le cifre di mercato si marcano con `data-mercato` (HTML) o `// check-prezzi: mercato` (TS).
- **Prezzi Google** (importi in `prezzi.ts`): Profilo Google (creazione + gestione mensile facoltativa), Google Ads (setup + gestione mensile, che sale oltre una soglia di budget: `GOOGLE_ADS_OLTRE`), Local Services Ads (setup, include il supporto a verifiche e documenti richiesti da Google, + gestione mensile). Il budget pubblicitario è sempre a parte, pagato dal cliente direttamente a Google.
- **Promo di lancio**: chiusa e rimossa dal codice (2026-11-30, scaduta il 30/09/2026). Niente prezzi barrati, badge o countdown. Se in futuro serve una promo, va calcolata anche al prerender (non solo lato browser), altrimenti l'HTML statico la mostra anche dopo la scadenza.
- **Footer legale**: P.IVA `18625461001` attiva dal 01/07/2026 (regime forfettario, art. 1 c. 54 L. 190/2014). In `shared/footer/footer.html` sono mostrati il numero e la dicitura forfettaria (compenso non soggetto a IVA né a ritenuta d'acconto). La FAQ "Devo pagare l'IVA?" (`faq/faq.html`, gruppo 01) spiega al cliente che la fattura è senza IVA. I prezzi del listino sono già IVA esclusa/non applicata (coerente col forfettario).

## Da fare / segnaposto

- WhatsApp: numero reale (`393897979420`). Email: `ciao@alessiopes.it` attiva e usata ovunque nel sito (alias Tophost con risposta/send-as dalla Gmail di Alessio).
- Foto: **attiva in `/chi-sono`** (headshot 1:1 `public/alessio.webp`; lo slot `.about-photo` è reso quadrato via `.about-photo img` in `styles.css`, e la griglia torna a 2 colonne via `:has`). In `home.html` lo slot resta **nascosto** (`@if(false)`) per scelta. Per cambiare/rimuovere la foto: `chi-sono.html` + `public/alessio.webp`.
- **Progetti**: ATTIVI. `/progetti` è un indice corto: sezione "Casi studio" con una card per cliente (ancora `#general-services-2013` tenuta per i vecchi link) che porta alla pagina dedicata, poi le demo personali che aprono direttamente l'app online. Il **caso studio General Services 2013** sta in `/progetti/general-services-2013/` (`pages/progetti/general-services-2013/`, layout `.gs-*` in `styles.css` (blocco CASO STUDIO): 4 card numeri `.gs-stat` con icona che si disegna e contatore che sale lato browser (l'HTML prerenderizzato ha i valori finali; niente animazione con prefers-reduced-motion), poi card 01/02/03 (02 con screenshot in una finestra browser cliccabile verso il sito del cliente, 03 con la riga "quanto costa"), recensione a tutta larghezza e CTA; riusabile per i prossimi casi studio; termoidraulico, sito vetrina su misura + Google Ads, pubblicazione approvata dal titolare col nome dell'azienda): situazione -> cosa ho fatto -> risultati **riferiti dal titolare (novembre 2026)**, nota onesta ("la crescita arriva soprattutto da annunci e chiamate dirette"), recensione Trustpilot. Usare **solo i fatti approvati**, niente citazioni inventate. Numeri in pagina (riferiti dal titolare, aggiornati e approvati il 2026-12-01): 7-10 contatti al giorno tra telefonate e WhatsApp, 2-3 appuntamenti al giorno con clienti nuovi entro 10 minuti di auto, budget Google Ads ~10€ al giorno, quindi ~3-5€ di annunci per appuntamento (contatti e appuntamenti sono quelli da sito + Google, non il passaparola). Il vecchio dato del pannello (146 telefonate feb-nov 2026, ~14€ a telefonata) non si usa più. Aggiornare solo con dati confermati dal titolare. Segnaposto nascosto rimasto: `[CITAZIONE DA CONFERMARE CON IL CLIENTE]` (commento). Poi la griglia "Progetti personali e demo" (InViaggio, Suea Fai, Guess the Char) con la riga "Dimostra: …". **InViaggio** (app per agenzie e tour operator, repo `inviaggio` a parte) ha la sua pagina `/progetti/inviaggio/` (`pages/progetti/inviaggio/`, stili `.iv-*` in fondo a `styles.css`, blocco PROGETTO INVIAGGIO): riusa `.sec-title`/`.num`, `.pledges`, `.steps`, `.gs-win`; telefoni disegnati in CSS (`.iv-phone`, larghi fino a 360 px perché l'app si legga anche da mobile), sezione 02 con la vista ufficio, che fino a 640 px diventa `inviaggio-ufficio-m-*.webp` (le schede Adesso, Ritrovo e Allerte una sotto l'altra, `<picture>`), sezione 05 a schede (`.iv-show`: sei schede con icona sopra un telefono grande, testo e frecce accanto; elenco `SHOTS` e signal `shot` in `inviaggio.ts`; scorre da sola ogni 6 secondi solo quando la sezione è visibile, si ferma al primo tocco, ferma con prefers-reduced-motion; su mobile schede 3 per riga, testo sopra il telefono e frecce sotto), schede con icona `.iv-tile` (04 e 08), separatori leggeri tra le sezioni; screenshot dei telefoni fatti a 390 px di larghezza come un telefono vero; ogni screenshot c'è in due versioni, `.iv-d` (tema scuro) e `.iv-l` (chiaro), mostrate secondo `data-theme`. Screenshot dalla demo (tour finto) in `public/projects/inviaggio-*.webp`; la demo è su `inviaggio-demo.alessio-pes-it.workers.dev`. Niente prezzi in pagina (solo nell'offerta). Home "Lavori recenti", recensione in home e `/google` linkano la pagina del caso studio. Nuovi casi studio: una pagina `/progetti/<slug>/` (rotta + sitemap) e una card nell'indice. Screenshot WebP in `public/projects/`.
- **Recensioni**: sezione "Dicono di me" (`home.html`, `@if (true)`) ATTIVA con recensioni **vere** da **Trustpilot** (non più Google/finte). Hardcoded (niente widget/API di terze parti: si romperebbe il cookieless e peserebbe sul LCP), con lieve pulizia di punteggiatura (non verbatim assoluto) + badge "verificata su Trustpilot" che linka **alla singola recensione** (profilo: `it.trustpilot.com/review/alessiopes.it`). Il nome recensore ha il ruolo/attività linkata a `/progetti` dove serve (es. Gavino Masala = titolare General Services 2013). La griglia `.reviews-grid` è a **2 colonne su desktop** (1 su mobile): con 1 sola recensione la card resta a sinistra e il posto per la seconda è a destra. Per aggiungerne: una nuova `.review` nella griglia; valutare un link "tutte le recensioni su Trustpilot" quando saranno ≥2.
- **Guess the Char su Play Store**: in test di produzione (richiesto 2026-06-24), non ancora pubblicata. Quando è live sullo store, aggiungere un badge/link "Google Play" alla sua card in `progetti.html` (e `home.html`) e aggiornare il tipo (oggi "Web app · PWA"). Finché non è live, niente link allo store (eviterebbe link morti).
