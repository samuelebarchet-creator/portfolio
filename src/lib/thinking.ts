export type ThinkingPost = {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription?: string;
  category: string;
  readTime: string;
  date: string;
  /** Data dell'ultima modifica sostanziale (ISO), se diversa dalla pubblicazione. */
  updated?: string;
  content: string;
  heroImage?: string;
  heroImageMobile?: string;
};

export const thinkingPosts: ThinkingPost[] = [
  {
    slug: 'marketing-palestra-belluno-caso-allfit',
    title: 'Come fare marketing per una palestra: il caso All Fit',
    excerpt:
      'La maggior parte delle palestre fa marketing come se fosse ancora il 2015: sconti e basta. Il caso All Fit mostra cosa cambia quando posizionamento, tono di voce e contenuti lavorano insieme, anche in un mercato piccolo come quello di Belluno.',
    metaDescription: 'Come fare marketing per una palestra oltre gli sconti: posizionamento, tono di voce e contenuti nel caso All Fit, in un mercato piccolo come Belluno.',
    category: 'Social Media',
    readTime: '6 min',
    date: '2026-09-15',
    updated: '2026-12-29',
    content: `Chi gestisce una palestra, in quasi tutti i casi, fa marketing con due leve: lo sconto sull'iscrizione e il volantino. Funziona, ma ha un limite chiaro: attira chi cerca il prezzo più basso, non chi cerca quella palestra specifica. Con All Fit, catena di palestre tra Belluno, Sedico e Trichiana (con un quarto club a Ponte di Piave, aperto a ottobre 2026), abbiamo lavorato sul problema opposto: costruire un motivo per scegliere All Fit che non fosse il prezzo.

## Il posizionamento prima del contenuto

Il punto di partenza non è stato "cosa postiamo questa settimana", ma una domanda più scomoda: perché uno dovrebbe iscriversi qui e non nella palestra a 5 minuti di distanza? La risposta che abbiamo costruito insieme alla proprietà è stata **"Accessibile, non low cost"**: un posizionamento che rifiuta sia l'estetica da palestra economica sia quella intimidatoria da bodybuilding hardcore. Prima si decide questo, poi si scrive il resto. Fare il contrario, produrre contenuti e sperare che un'identità emerga da sola, è l'errore più comune che vedo, non solo nel fitness.

Da questo posizionamento sono derivate scelte concrete: un tono di voce anti-scusa e incoraggiante (mai "dai su, puoi farcela" da coach motivazionale, piuttosto diretto e senza fronzoli), e un sistema visivo dark-first con giallo acido, una scelta che distingue immediatamente i contenuti All Fit da qualunque altra palestra della zona che scorra nel feed.

## Chi mostri conta quanto cosa dici

Nel fitness locale, il contenuto che funziona meglio non è quello patinato, è quello riconoscibile. Per All Fit questo si traduce in due formati ricorrenti: talking-head con il founder e interviste agli istruttori. Non sono contenuti "prodotti", sono conversazioni vere con la telecamera in mezzo, ed è esattamente il motivo per cui funzionano meglio di uno spot patinato: chi vive a Belluno o Sedico probabilmente conosce di persona chi parla nel video, o lo incrocerà in palestra. Questo è un vantaggio che un'agenzia esterna, senza rapporto diretto con lo staff, fatica a replicare.

## Il paid media non sostituisce la strategia, la amplifica

Per il lancio del quarto club (Ponte di Piave) le campagne Meta e YouTube sono state impostate su tre obiettivi distinti, non uno generico "fai vedere il post a più gente possibile": local awareness (far sapere che sta aprendo), lead gen pre-apertura (raccogliere contatti prima che apra), local belonging (far sentire la community esistente parte del progetto). **Tre obiettivi diversi richiedono creatività diverse**: usare lo stesso contenuto per tutti e tre è lo spreco di budget più comune che vedo nelle PMI locali. Il monitoraggio via Supermetrics (incrociando Meta Ads e GA4) serve proprio a capire quale dei tre sta effettivamente portando risultati, non solo impressioni.

## Anche l'offline ha bisogno di un concept, non solo di uno spazio

Un dettaglio che spesso si sottovaluta: i materiali OOH (la grafica sul bus della linea Belluno–Trichiana, il led wall) non sono la stessa grafica del post Instagram ingrandita. Un formato che deve essere letto in due secondi dal finestrino di un autobus in movimento richiede un concept diverso: leggibilità immediata, niente fotorealismo che si perde a distanza, un messaggio solo. Trattare l'OOH come "riciclo del contenuto social" è un altro errore frequente.

## Cosa portare via se non gestisci una palestra

Il principio vale oltre il fitness, per qualunque business locale: **decidi prima cosa ti distingue da chi ti sta a due isolati di distanza, poi costruisci contenuti coerenti con quella scelta**, non il contrario. E se il tuo pubblico è locale, le persone che mostri nei contenuti sono un asset di marketing tanto quanto la grafica.

Il progetto completo è nel [case study All Fit](/projects/allfit). Se hai un'attività nel bellunese e vuoi impostare i social con la stessa logica, ecco come lavoro sui [social media a Belluno](/belluno/social-media).`,
  },
  {
    slug: 'quanto-costa-social-media-manager',
    title: 'Quanto costa un social media manager: prezzi e cosa incide',
    excerpt:
      'Un freelance costa indicativamente tra 300 e 1.500 € al mese, un\'agenzia da circa 2.000 €. La cifra però dice poco se non si sa cosa include. Ecco cosa fa salire o scendere il prezzo e come leggere un preventivo.',
    metaDescription: 'Quanto costa un social media manager al mese: prezzi indicativi di freelance e agenzie, cosa fa cambiare la cifra e quali domande fare prima di firmare.',
    category: 'Social Media',
    readTime: '4 min',
    date: '2026-12-29',
    content: `In Italia un social media manager freelance costa indicativamente **tra 300 e 1.500 € al mese**, mentre un'agenzia parte da circa 2.000 €. Sono i valori pubblicati da [Cronoshare](https://www.cronoshare.it/quanto-costa/social-media-manager) a gennaio 2026.

È un'indicazione, non un listino: arriva da una piattaforma di preventivi, non da un'indagine statistica. E la forchetta è larga perché con lo stesso nome si vendono lavori molto diversi.

## Cosa fa cambiare il prezzo

- **Quanti canali.** Instagram e Facebook possono condividere buona parte dei contenuti. LinkedIn o TikTok quasi mai: chiedono un lavoro a parte.
- **Chi produce foto e video.** Usare materiale vostro costa meno. Se servono riprese in sede e montaggio, il tempo cresce in fretta.
- **La strategia.** Pubblicare tre post a settimana è un lavoro. Decidere cosa dire, a chi e perché è un altro, e viene prima.
- **Le campagne.** Gestire Meta Ads richiede ore in più ogni mese. Il budget che va a Facebook e Instagram è sempre separato dal compenso.
- **Commenti e messaggi.** Rispondere ogni giorno al posto vostro è un impegno costante: va concordato, non dato per scontato.

## Freelance, agenzia o persona interna?

**Freelance**: parlate con chi fa il lavoro e la spesa è di solito più bassa. Il limite è il tempo: una persona sola non copre grandi volumi.

**Agenzia**: ha più figure insieme, utili se servono video, grafica, sito e campagne in quantità. Costa di più e spesso il referente non è chi esegue.

**Persona interna**: conosce l'azienda meglio di tutti. Conviene se i social occupano davvero buona parte della settimana, oppure affiancata da un consulente per i primi mesi.

## Quanto dovrebbe spendere una piccola attività?

Dipende da quanto vale per voi un cliente. Fate un conto semplice: se un cliente nuovo vi lascia 200 € di margine e spendete 600 € al mese, ve ne servono tre in più ogni mese solo per andare in pari.

Se tre clienti sono realistici, ha senso parlarne. Se non lo sono, meglio iniziare da qualcosa di più piccolo: la scheda Google in ordine, qualche ora di impostazione, un piano che pubblicate voi. Ne parlo nella pagina sulla [SEO locale](/belluno/seo-locale).

## Sei domande da fare prima di firmare

- Quanti contenuti sono inclusi ogni mese, e di che tipo?
- Chi fa foto e video?
- Il budget pubblicitario è compreso o a parte?
- Chi risponde a commenti e messaggi?
- Che report riceviamo, e con quali numeri?
- Se smettiamo, profili, foto e accessi restano a noi?

L'ultima è quella che si dimentica più spesso. La risposta deve essere sì.

## Quando un prezzo è troppo basso

Se la cifra è molto sotto la media, fate il conto delle ore. Pochi euro al giorno non bastano per capire la vostra attività: di solito comprano grafiche generiche che potrebbero stare sulla pagina di chiunque. Una presenza così c'è, [ma non è una strategia](/thinking/social-media-non-e-strategia).

## Come faccio io

Si parte da una call gratuita di 30 minuti. Poi vi mando una proposta scritta: cosa fare, in che ordine, con che tempi e a che prezzo. Potete scegliere fra gestione completa e affiancamento di chi in azienda segue già i social. Trovate il confronto nella pagina [social media manager a Belluno](/belluno/social-media).

## Fonti

- [Quanto costa un Social Media Manager?](https://www.cronoshare.it/quanto-costa/social-media-manager), Cronoshare (9 gennaio 2026)`,
  },
  {
    slug: 'social-media-ecommerce-locale-caso-3daxis',
    title: 'Social media per un e-commerce locale: il caso 3D Axis',
    excerpt:
      'Vendere online e avere un negozio fisico allo stesso tempo significa parlare a pubblici diversi con lo stesso account social. Il caso 3D Axis mostra come tenere insieme maker privati, scuole e aziende senza disperdere il messaggio.',
    metaDescription: 'Social media per un e-commerce con negozio fisico: come parlare a maker, scuole e aziende senza disperdere il messaggio. Il caso 3D Axis.',
    category: 'Digital Marketing',
    readTime: '6 min',
    date: '2026-09-15',
    content: `Un rivenditore di stampanti 3D con negozi fisici e vendita online in tutta Italia ha un problema che molti e-commerce locali condividono: il suo pubblico non è uno, sono almeno tre. Ci sono i maker privati che comprano un filamento per un progetto personale, ci sono le scuole che cercano stampanti per la didattica (spesso tramite carta del docente), e ci sono le aziende che valutano un acquisto B2B. Gestire i social di 3D Axis significa parlare a tutti e tre senza che nessuno dei tre si senta ignorato, e senza tre account diversi, che per una PMI è quasi sempre insostenibile.

## Un tono di voce che regge su pubblici diversi

La scelta di fondo per 3D Axis è stata **"makers before sellers"**: diretto, caldo, non commerciale. Non è uno slogan da ufficio marketing, è un filtro pratico che si applica a ogni singolo contenuto: se un post suona come una scheda prodotto, si riscrive. Questo tono funziona proprio perché non è specifico di un pubblico: un maker privato e un insegnante di tecnologia rispondono allo stesso modo a un tono onesto e non patinato, anche se cercano cose diverse.

## Partire da una nota vocale, non da un brief

Un dettaglio operativo che vale la pena raccontare perché è replicabile da chiunque gestisca contenuti per un piccolo team: il processo con 3D Axis parte quasi sempre da un'idea grezza, una nota vocale o un appunto informale di chi lavora in negozio ogni giorno, che poi viene trasformata in copy finale. Chi vive il prodotto e il cliente ogni giorno (il tecnico che fa le riparazioni, chi risponde al telefono) ha spesso l'intuizione migliore per un contenuto, anche se non sa scriverla in forma di post. **Il lavoro di chi gestisce i social, in questi casi, è tradurre quell'intuizione, non inventarne una nuova da zero.**

## Un piano editoriale con pillar, non un calendario di post a caso

Per tenere insieme pubblici diversi senza disperdere il messaggio, la pianificazione segue pillar tematici distinti (contenuto tecnico, storytelling del team, novità prodotto, contenuto educativo per le scuole), ciascuno con hook e obiettivi propri, tracciati in un foglio di lavoro strutturato con numerazione progressiva. Non è burocrazia fine a se stessa: è quello che permette di rispondere alla domanda "abbiamo parlato abbastanza alle scuole questo mese, o solo ai maker privati?" senza doverlo indovinare a occhio scorrendo il profilo.

## Il customer care è comunicazione, non assistenza

Le risposte ai commenti social, informali, dirette, con qualche emoji quando ha senso, mai eccessivamente formali, non sono "gestione ticket": sono contenuto tanto quanto un post. Chiunque legga i commenti sotto un post vede anche come l'azienda risponde, e quella risposta comunica il brand tanto quanto la caption sopra.

## Misurare in modo che il team capisca, non solo chi fa marketing

I report mensili di performance non si fermano ai numeri grezzi dell'export Meta: includono un confronto mese su mese e una sintesi in linguaggio semplice, pensata per chi in azienda non mastica gergo da marketer. **Un report che solo chi l'ha scritto sa leggere è un report che nessuno usa per decidere davvero qualcosa.**

## Cosa portare via se il tuo pubblico è "diviso" tra privati e aziende

Non serve moltiplicare gli account, serve un tono abbastanza onesto da reggere su pubblici diversi e un piano editoriale che tenga traccia consapevolmente di chi stai raggiungendo, non solo di cosa stai pubblicando.

Il progetto completo è nel [case study 3D Axis](/projects/3d-axis). Per un'attività del bellunese il punto di partenza è lo stesso: [social media a Belluno](/belluno/social-media).`,
  },
  {
    slug: 'meta-ads-non-convertono',
    title: 'Perché le tue campagne Meta non convertono (e non è colpa del budget)',
    excerpt:
      'Aumenti il budget, i risultati non cambiano. Aumenti ancora, idem. Il problema quasi mai è quanto spendi: è cosa stai amplificando. Una lettura pratica su dove si rompe la catena.',
    metaDescription: 'Aumenti il budget ma i risultati non cambiano? Il problema quasi mai è quanto spendi, ma cosa amplifichi. Dove si rompe la catena delle campagne Meta.',
    category: 'Digital Marketing',
    readTime: '7 min',
    date: '2026-06-20',
    updated: '2026-12-29',
    content: `Scenario tipico: spendi 500 euro al mese su Meta, i risultati sono deludenti, e la soluzione che ti viene proposta è aumentare il budget. Metti altri 200 euro. I risultati migliorano un po', ma non abbastanza. Metti altri 300. A quel punto stai spendendo mille euro al mese per numeri che dovrebbero costarti la metà.

**Il problema non è il budget.** Il problema è che il budget stai amplificando qualcosa che non funziona.

## Meta è un amplificatore, non un generatore di domanda

Questo è il malinteso fondamentale. **Meta Ads non crea interesse dove non c'è.** Porta il tuo messaggio davanti a persone che potrebbero essere interessate. Se il messaggio è sbagliato, il targeting è generico o la pagina di destinazione non converte, nessuna spesa pubblicitaria risolve il problema.

L'algoritmo di Meta è diventato molto bravo a trovare le persone giuste. Così bravo che il targeting demografico classico (età, interessi, comportamenti) conta sempre meno rispetto a qualche anno fa. Quello che conta di più è la creatività. Il formato, il copy, il video, la foto. Perché è dalla creatività che l'algoritmo capisce *chi risponde*, chi clicca, chi compra.

**In pratica: la tua creatività è il tuo targeting.**

Se mostri un'inserzione e risponde un certo tipo di persona, il sistema impara da quel segnale e va a cercare persone simili. Se l'inserzione è generica, attira persone generiche. Se è precisa, attira persone precise.

## Il messaggio che parla a tutti non parla a nessuno

Il primo posto dove guardare quando una campagna non funziona non è il pubblico: **è il messaggio.**

Prendi la tua inserzione. Leggila come se non sapessi nulla del tuo brand. Risponde a un problema specifico di una persona specifica? O è una dichiarazione su chi sei e cosa fai?

"Siamo un'azienda specializzata in soluzioni innovative per la comunicazione integrata." È un messaggio. Ma non è rivolto a nessuno in particolare. Non risolve nessun problema. Non crea urgenza. Non motiva nessun clic.

Un messaggio efficace parte dal **problema del cliente**, non dalle caratteristiche del prodotto. "Hai un negozio fisico ma non sai come portare clienti online?" È diretto. È specifico. Parla a qualcuno che si riconosce in quel problema.

**Più il messaggio è preciso, più l'algoritmo trova le persone giuste. Chi risponde è esattamente il tuo cliente ideale.**

## Stai ottimizzando per la metrica sbagliata

Secondo errore classico: scegliere l'obiettivo sbagliato al momento della creazione della campagna.

Meta ti chiede cosa vuoi ottenere: traffico, visualizzazioni, lead, acquisti. Molti scelgono traffico perché costa meno e i numeri sembrano migliori. CPM basso, tanti clic, tanta gente sul sito. Poi però nessuno compra, nessuno lascia il contatto, e il problema sembra il sito o l'offerta.

Il problema è a monte. Stai ottimizzando per la metrica sbagliata. Meta porta traffico quando chiedi traffico. Ma chi clicca su un'inserzione ottimizzata per traffico non è necessariamente qualcuno disposto ad acquistare: è qualcuno *disposto a cliccare*. L'algoritmo sa esattamente cosa stai cercando e lo trova.

**Ottimizza sempre per l'azione che vuoi che le persone facciano.** Se vuoi lead, usa l'obiettivo lead generation con il form nativo di Meta. Se vuoi acquisti, usa conversioni con il pixel configurato correttamente e gli eventi di acquisto tracciati. Costa di più a breve termine, ma il sistema impara a trovare persone che effettivamente agiscono, non solo persone che cliccano.

## Il clic è solo l'inizio

Anche con il messaggio giusto e l'obiettivo corretto, le campagne falliscono se la pagina di destinazione non è allineata con l'inserzione.

Allineamento significa che chi arriva sulla pagina dopo aver cliccato trova esattamente quello che l'inserzione prometteva. Stesso linguaggio, stessa offerta, stesso tono, stessa promessa visiva. Nessun salto logico tra il prima e il dopo.

Se l'inserzione parla di uno sconto del 20% e la pagina non lo menziona immediatamente, hai già perso. Se l'inserzione è visivamente moderna e il sito sembra fermo al 2015, hai già perso. Se la call to action dell'inserzione è "scopri di più" ma la pagina chiede subito i dati di pagamento, hai già perso.

Il percorso dall'inserzione alla conversione deve essere *fluido*, coerente, senza attrito. Ogni discontinuità si traduce in abbandono, e in soldi spesi per niente.

## Il budget come leva, non come soluzione

Una volta che hai un messaggio preciso, l'obiettivo giusto e una landing page che converte, allora il budget diventa una leva reale. Puoi aumentarlo con ragionevole certezza che i risultati scalino in modo proporzionale.

Prima di aumentarlo, però, conviene provare tre modifiche a parità di spesa: riscrivere il copy, cambiare formato (per esempio da immagine statica a video breve di 15 secondi) e allineare la landing page al messaggio dell'inserzione. Se il costo per lead scende, sai che il problema non era il budget.

**L'efficienza non viene dai soldi. Viene dalla coerenza tra messaggio, creatività e destinazione.**

## Da dove iniziare

Se le tue campagne non performano, prima di toccare il budget fai queste tre cose.

**Rivedi il messaggio.** Chi è la persona specifica che stai cercando di raggiungere? Qual è il problema concreto che stai risolvendo? Il tuo copy parte da lì o parte da te?

**Controlla l'obiettivo di campagna.** Stai ottimizzando per l'azione che vuoi o per una metrica che sembra buona ma non è quella che conta?

**Verifica la coerenza.** Clicca sulla tua inserzione come se fossi un cliente. Cosa trovi dall'altra parte? È quello che ti aspettavi?

Il budget viene dopo. Prima si sistema la macchina.`,
  },
  {
    slug: 'ai-comportamento-utenti-2026',
    title: "Come l'AI sta cambiando il comportamento degli utenti nel 2026",
    heroImage: '/thinking/ai-comportamento-utenti-2026.jpg',
    heroImageMobile: '/thinking/ai-comportamento-utenti-2026-mobile.jpg',
    excerpt:
      "Nel 2026 le persone non cercano più solo su Google. Cercano su ChatGPT, Perplexity, Gemini. Il modo in cui i brand vengono trovati (o ignorati) sta cambiando in modo strutturale. Ecco cosa sta succedendo e cosa fare.",
    metaDescription: 'Le persone non cercano più solo su Google, ma anche su ChatGPT, Perplexity e Gemini. Come cambia il modo in cui i brand vengono trovati e cosa fare.',
    category: 'AI & Marketing',
    readTime: '6 min',
    date: '2026-06-14',
    content: `Per anni il ragionamento era semplice: vuoi essere trovato online? Fai SEO. Ottimizza il sito, scala le SERP di Google, genera traffico organico.

Quel modello non è morto. Ma non è più l'unico che conta.

## Il cambiamento che pochi hanno capito

Nel 2024 e 2025 una parte significativa delle ricerche si è spostata fuori da Google. ChatGPT ha superato 300 milioni di utenti attivi settimanali. Perplexity gestisce miliardi di query al mese. Gemini è integrato direttamente in Android e Chrome.

**Le persone non cercano più solo su Google. Chiedono direttamente alle AI.**

E le AI non restituiscono dieci link blu. Restituiscono una risposta. Un testo. Spesso senza link. Spesso senza citare fonti in modo esplicito.

Questo cambia tutto per chi fa comunicazione e marketing.

## Cosa sta cambiando nel comportamento di ricerca

Il pattern classico era: digito una query → leggo i titoli → clicco il link più rilevante → arrivo sul sito → mi convinco → converto.

Il nuovo pattern, per molte query, è: chiedo all'AI → ricevo una risposta sintetica → decido senza mai visitare un sito.

**Il tuo sito potrebbe non essere mai visitato, anche se l'AI ti cita.**

E se l'AI non ti cita? Non esisti. Non per quella persona, in quel momento, per quella domanda.

Il problema è che la maggior parte dei brand sta ancora ottimizzando per il vecchio comportamento. Pensa a Google, pensa ai click, pensa al traffico organico. Mentre il comportamento reale degli utenti si è già spostato altrove.

## GEO: il nuovo campo da gioco

Si chiama **GEO (Generative Engine Optimization)** ed è la disciplina che si occupa di ottimizzare la presenza di un brand nelle risposte dei motori generativi: ChatGPT, Perplexity, Gemini, Claude, Copilot.

Non è la morte della SEO. È il suo allargamento obbligatorio.

La SEO tradizionale ottimizza per gli algoritmi di ranking di Google: link, autorità di dominio, keyword density, tempo sul sito, Core Web Vitals.

La GEO ottimizza per il modo in cui i modelli linguistici selezionano, valutano e citano le fonti quando generano una risposta. Le logiche sono diverse, spesso opposte.

**Per la SEO conta avere tanti link in entrata. Per la GEO conta essere citato da fonti che i modelli considerano autorevoli.** **Non basta un sito tecnicamente ottimizzato: serve una reputazione distribuita, coerente, citabile.**

## Il problema concreto delle PMI

Le grandi aziende si stanno attrezzando. Hanno team dedicati, consulenti specializzati, budget per costruire autorevolezza su più canali.

Le PMI, i freelance, i professionisti locali? La maggior parte non sa ancora che il problema esiste.

Fai una prova concreta: vai su ChatGPT o Perplexity e cerca il tuo nome, il nome della tua azienda, oppure una domanda che i tuoi clienti potrebbero fare per trovarti. Cosa risponde?

Se non compari, o se compari in modo inesatto, stai già perdendo visibilità su una quota crescente di ricerche.

## Cosa fare adesso

Non serve rivoluzionare tutto dall'oggi al domani. Serve capire dove si è e cosa manca.

**Costruisci autorevolezza citabile.** Scrivi contenuti specifici su temi in cui hai esperienza reale. Non guide generiche *intercambiabili*, ma punti di vista precisi, dati, esperienze dirette. Le AI tendono a citare fonti con un profilo *chiaro e riconoscibile*, non contenuti che potrebbero venire da chiunque.

**Ottimizza la struttura delle informazioni.** FAQ chiare, dati strutturati (schema.org), titoli descrittivi, credenziali leggibili. I modelli AI estraggono le informazioni in modo diverso da Google: privilegiano la chiarezza strutturale rispetto alla densità di keyword.

**Cura la tua presenza esterna.** LinkedIn, menzioni su siti di settore, articoli guest, interviste. La GEO si costruisce soprattutto fuori dal tuo sito. Un brand citato da altri è molto più credibile agli occhi dei modelli generativi rispetto a uno che parla solo di sé stesso.

**Monitora come vieni percepito.** Questa è la parte che quasi nessuno fa: capire sistematicamente come i principali modelli AI descrivono il tuo brand, in quali contesti ti citano, con quale frequenza.

## Citationrate: lavorare su questo dall'interno

È il motivo per cui nel 2026 ho fatto parte del founding team di **[Citation Rate](https://citationrate.com)**: dare alle aziende uno strumento concreto per misurare e migliorare la propria visibilità nei motori generativi.

Il nome dice tutto: non basta essere online, bisogna essere *citati*. La citation rate, ovvero la frequenza con cui un brand viene menzionato nelle risposte AI, è diventata una metrica che chi fa marketing non può più ignorare.

Il mercato della GEO è ancora agli inizi in Italia. Chi costruisce autorevolezza citabile adesso ha un vantaggio reale su chi aspetta che il tema diventi mainstream.

Se vuoi capire come integrare la GEO nella tua strategia di comunicazione, parti dalla sezione [servizi](/servizi), oppure dai un'occhiata a come ho applicato questi principi nei [progetti che ho seguito](/lavori).

## Fonti

- [Report sulle funzionalità di AI generativa in Search Console](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), Google Search Central Blog, giugno 2026
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google Search Central
- [Modello linguistico di grandi dimensioni](https://it.wikipedia.org/wiki/Modello_linguistico_di_grandi_dimensioni), Wikipedia
- [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), Aggarwal et al. (arXiv, 2023)`,
  },
  {
    slug: 'geo-vs-seo',
    title: 'GEO vs SEO: differenze e opportunità',
    excerpt:
      'GEO e SEO non sono la stessa cosa. La SEO ti fa trovare su Google. La GEO ti fa citare da ChatGPT, Perplexity e Gemini. Nel 2026, hai bisogno di entrambe. Non molti lo sanno ancora.',
    metaDescription: 'La SEO ti fa trovare su Google, la GEO ti fa citare da ChatGPT, Perplexity e Gemini. Differenze, opportunità e perché oggi servono entrambe.',
    category: 'AI & Marketing',
    readTime: '5 min',
    date: '2026-06-15',
    updated: '2026-12-29',
    content: `La SEO serve a farsi trovare nei risultati di Google. La GEO (Generative Engine Optimization) serve a farsi citare o nominare nelle risposte di ChatGPT, Perplexity e Gemini. Non sono alternative: quando un'AI cerca sul web, prima recupera le pagine con una ricerca e poi sceglie quali usare. Chi non viene trovato non può essere citato.

Qui trovi le differenze pratiche, cosa è stato misurato finora e da dove conviene partire.

## Cosa significa SEO (e cosa non è più sufficiente)

La SEO (Search Engine Optimization) è la disciplina che ottimizza un sito per apparire nei risultati di Google e degli altri motori di ricerca tradizionali.

Per trent'anni ha funzionato così: l'utente digita una query → Google restituisce una lista ordinata di link → l'utente clicca sul risultato più rilevante → visita il sito.

La SEO ottimizza ogni passaggio di questo processo: la pertinenza della pagina, l'autorevolezza del dominio, la velocità di caricamento, i link in entrata, la struttura dei contenuti.

È ancora necessaria. Ma non è più sufficiente da sola.

## Cosa cambia con i motori generativi

Dal 2023 in poi, una parte crescente delle ricerche passa attraverso strumenti come ChatGPT, Perplexity, Gemini, Claude e Google AI Overview.

Questi strumenti non restituiscono una lista di link. **Generano una risposta.** Un testo. Spesso senza fonti cliccabili. Spesso senza portare traffico al sito.

Il comportamento dell'utente cambia: invece di digitare una query e scorrere i risultati, *chiede direttamente all'AI*. Se non sei nella risposta, non esisti per quell'utente in quel momento.

## GEO: ottimizzare per essere citati, non solo trovati

La GEO si occupa di aumentare la probabilità che un brand, un professionista o un prodotto venga **menzionato nelle risposte dei motori generativi**.

Non si tratta di "fregare" l'algoritmo. Si tratta di diventare genuinamente la risposta più credibile per certe domande.

Le differenze pratiche:

**SEO** → ottimizza per keyword e posizione su Google.
**GEO** → ottimizza per citabilità e rilevanza nei modelli linguistici.

**SEO** → misura posizioni, click e traffico organico.
**GEO** → misura citation rate, frequenza di menzione e contesto delle risposte AI.

**SEO** → dipende soprattutto da ciò che c'è sul tuo sito.
**GEO** → dipende da ciò che c'è sul tuo sito **più** da ciò che gli altri dicono di te.

## Cosa conta per la GEO

Il funzionamento interno dei modelli non è pubblico, quindi si può misurare l'esito, non vedere l'algoritmo. Queste sono le aree su cui ha senso lavorare:

**Presenza esterna coerente.** Menzioni su LinkedIn, articoli di settore, interviste, Wikipedia. I modelli "conoscono" il web che hanno visto durante il training e aggiornano periodicamente.

**Chiarezza dell'identità.** Un brand con un profilo definito (chi è, cosa fa, per chi) è più facile da citare correttamente rispetto a uno generico.

**Struttura dei contenuti.** FAQ chiare, dati strutturati (schema.org), definizioni. I modelli preferiscono fonti facili da leggere e sintetizzare.

**Specificità e autorevolezza.** Un articolo che approfondisce davvero un tema ha più probabilità di essere citato rispetto a contenuti superficiali ottimizzati solo per keyword.

## Citazione e menzione non sono la stessa cosa

**Citazione**: l'AI usa una tua pagina come fonte e la collega. Può portare una visita. Si lavora su contenuti verificabili e accessibili.

**Menzione**: l'AI nomina la tua azienda nel testo. Ti fa entrare fra le alternative considerate. Si lavora su reputazione e fonti esterne.

Un'azienda poco nota può essere citata come fonte senza essere consigliata come marca. Prima di iniziare conviene decidere quale delle due serve.

## Cosa è stato misurato finora

- Aggiungere fonti, citazioni testuali e statistiche a una pagina ne ha aumentato la visibilità fino al 40% in un esperimento controllato ([Aggarwal et al., 2023](https://arxiv.org/abs/2311.09735)). L'effetto cambia secondo il settore.
- Su 75.000 marchi, le menzioni su altri siti sono più legate alla presenza nelle AI Overviews (0,664) rispetto ai link in entrata (0,218) ([Ahrefs, 2025](https://ahrefs.com/blog/ai-overview-brand-correlation/)). È una correlazione: non dimostra che le menzioni siano la causa.
- Le risposte cambiano da una prova all'altra: per misurare la visibilità di un marchio servono almeno 7 ripetizioni per domanda ([Schulte et al., 2026](https://arxiv.org/abs/2604.07585), preprint).

## SEO e GEO insieme: non un'alternativa

SEO e GEO non si escludono. Si integrano.

Un sito ben ottimizzato per Google è spesso già in buona posizione per la GEO: struttura chiara, contenuti di qualità, autorevolezza. Ma la GEO richiede un passo in più: costruire una **presenza esterna riconoscibile** e curare la citabilità dei propri contenuti.

La strategia più efficace nel 2026 usa entrambe, con priorità diverse:

- Traffico organico e visibilità su Google → **SEO**
- Brand awareness nei motori AI e autorevolezza percepita → **GEO**
- Posizionamento come esperto di settore → **entrambe**

## Il vantaggio di muoversi adesso

In Italia, la GEO è ancora un territorio poco presidiato. La maggior parte delle agenzie e dei professionisti parla ancora solo di SEO.

**Chi costruisce autorevolezza citabile adesso (contenuti specifici, presenza esterna coerente, struttura ottimizzata per i modelli AI) ha un vantaggio che tra due anni sarà molto più costoso da recuperare.**

È *la stessa opportunità* che esisteva con la SEO nei primi anni 2000. Tranne che il ciclo si sta accorciando.

Se vuoi capire come integrare SEO e GEO nella tua strategia digitale, guarda la sezione [servizi](/servizi), in particolare la voce GEO Optimization. Oppure leggi come ho [applicato questi principi sui progetti seguiti](/lavori).

## Fonti

- [Da Search a Recommendation: come l'IA ridisegna il percorso d'acquisto del consumatore e le logiche di posizionamento delle imprese](/tesi), la mia tesi di laurea magistrale (Università IULM, 2026)
- [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), Aggarwal et al., Princeton University e IIT Delhi (arXiv, 2023): lo studio che ha introdotto il termine
- [Generative engine optimization](https://en.wikipedia.org/wiki/Generative_engine_optimization), Wikipedia
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google Search Central
- [Introduzione ai dati strutturati](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), Google Search Central`,
  },
  {
    slug: 'brand-prima-dei-contenuti',
    title: "Perché costruisci contenuti prima di avere un brand",
    excerpt:
      "La maggior parte dei brand inizia a postare prima di sapere cosa vuole comunicare. Il risultato è tanto rumore, poco segnale. Ecco il problema e come uscirne.",
    category: 'Brand Strategy',
    readTime: '4 min',
    date: '2025-11-10',
    content: `Ogni giorno vedo brand che aprono un profilo Instagram, iniziano a postare e poi si chiedono perché non funziona.

Il problema non è la frequenza. Non è la qualità delle immagini. Non è l'algoritmo.

**Il problema è che stanno costruendo senza fondamenta.**

## Il sintomo più comune

Quando inizio una nuova collaborazione, la prima domanda che faccio è semplice: a chi stai parlando e cosa vuoi che pensi di te?

La maggior parte delle persone non sa rispondere. Sa cosa vende. Sa come si chiama. Ma non sa **chi è** il brand, cosa lo rende diverso, quale spazio vuole occupare nella mente delle persone.

Eppure continua a pubblicare contenuti.

Il risultato è quello che vedo ogni giorno: post che cambiano tono settimana per settimana, visual incoerenti, messaggi che parlano a tutti e non convincono nessuno.

## Cosa succede quando costruisci al contrario

**Il contenuto senza brand strategy è rumore.** Può sembrare attività, ma non produce direzione.

Quando manca un posizionamento chiaro, ogni decisione comunicativa diventa un'opinione. "Questo post mi piace" sostituisce "questo post è coerente con chi siamo". Il risultato è un'identità che cambia a seconda di chi è in ufficio quel giorno.

Nel lungo periodo questo crea confusione. Le persone non capiscono cosa rappresenta il brand, non riescono a ricordarlo, non si fidano.

**La fiducia si costruisce sulla coerenza. La coerenza si costruisce sulla chiarezza. La chiarezza viene prima dei contenuti.**

## Il punto di partenza giusto

Prima di aprire Canva, prima di pianificare il calendario editoriale, devi rispondere a tre domande:

**Chi sei?** Non cosa vendi. Chi sei come brand: quali valori porta, quale punto di vista ha sul mondo, come si distingue da chi fa la stessa cosa.

**A chi parli?** Non "tutti". Un target preciso: cosa vuole, cosa teme, come prende decisioni, dove si informa.

**Perché dovrebbero sceglierti?** Qual è la tua differenza reale, quella che le persone possono percepire e che nessun competitor può copiare facilmente.

Solo quando hai risposte solide a queste tre domande puoi iniziare a costruire contenuti. Perché da quel momento ogni post, ogni storia, ogni campagna ha *una direzione*.

## La cosa che mi dicono sempre

"Ma non abbiamo tempo per la strategia, dobbiamo iniziare a comunicare."

Lo capisco. La pressione di essere presenti è reale. Ma considera questo: ogni mese che passi a pubblicare senza strategia è un mese in cui stai costruendo un'identità confusa nella mente delle persone. Quella confusione non sparisce quando finalmente decidi di fare le cose per bene. Devi prima disfarla.

Partire con chiarezza non è più lento. È più veloce, perché **ogni decisione che prendi dopo è più semplice**.

## Cosa fare adesso

Se stai pubblicando contenuti senza aver prima definito il tuo brand, non fermarti di colpo. Ma inizia a lavorare in parallelo sulla strategia.

Dedica del tempo a capire chi sei, a chi parli e perché sei diverso. Poi usa queste risposte come filtro per ogni decisione comunicativa che prendi.

Il contenuto smette di essere un'opinione e diventa *una scelta coerente*.

Se vuoi capire come questo principio si applica in pratica, puoi leggere i [servizi che offro](/servizi) o vedere come ho lavorato su alcuni [progetti reali](/lavori).`,
  },
  {
    slug: 'local-seo-vale-ancora',
    title: "La SEO locale vale ancora (anzi, vale di più)",
    excerpt:
      "Con l'esplosione di Google AI Overview molti pensano che la SEO sia morta. Per i business locali è il contrario: chi presidia bene il territorio digitale vince.",
    category: 'Digital Marketing',
    readTime: '5 min',
    date: '2025-10-22',
    content: `Negli ultimi mesi ho sentito la stessa domanda almeno venti volte: con Google AI Overview, ha ancora senso fare SEO?

La risposta dipende da cosa intendi per SEO. Per i business locali, la risposta è sì. Anzi, il momento è particolarmente favorevole.

## Cosa sta cambiando

Google sta inserendo risposte generate dall'AI in cima ai risultati per molte ricerche informative. "Come funziona il metabolismo", "qual è la capitale della Finlandia", "cos'è il marketing mix": per questi tipi di query l'AI risponde direttamente e molte persone non cliccano oltre.

Per i business locali, questa dinamica cambia poco.

Quando qualcuno cerca "idraulico a Milano" o "ristorante vicino a me" o "fisioterapista Bologna", Google non risponde con un paragrafo generato dall'AI. Risponde con una mappa, con tre schede Google Business, con risultati locali.

Quella sezione, il **Local Pack**, è ancora pienamente umana e ancora pienamente cliccabile.

## Perché vale di più adesso

I competitor che si aggiornano lentamente stanno spostando tempo e risorse sulla creazione di contenuti generici, convinti che sia l'unico modo per posizionarsi online.

Nel frattempo, la SEO locale rimane sottovalutata da molti. Chi presidia bene il territorio digitale (profilo Google Business ottimizzato, recensioni aggiornate, NAP coerente ovunque, contenuti localizzati sul sito) ha un vantaggio reale su chi non lo fa.

È uno spazio **meno affollato di quanto sembri**, *e lo rimarrà ancora per poco*.

## Cosa funziona oggi

Dalla mia esperienza, i fattori che fanno davvero la differenza:

**Google Business Profile.** Non basta averlo. Devi tenerlo aggiornato: foto recenti, orari corretti, risposta alle recensioni, descrizione che include le keyword locali.

**Recensioni.** Google le legge e le pesa. Avere 50 recensioni recenti vale più di avere 200 recensioni di tre anni fa. Crea un processo per raccoglierle sistematicamente, non aspettare che arrivino da sole.

**Coerenza NAP.** Nome, Indirizzo, Numero di telefono devono essere identici su ogni piattaforma: sito, Google Business, Facebook, directory di settore. Se variano, Google perde fiducia nella tua scheda.

**Contenuti localizzati.** Una pagina del tuo sito dedicata alla città in cui operi, con contenuto specifico e non copiato da template, rafforza la rilevanza geografica agli occhi di Google.

## Una cosa che molti ignorano

L'arrivo degli AI Overview sta portando il traffico qualificato ancora più verso i risultati locali. Se qualcuno fa una ricerca informativa e l'AI risponde, quella persona ha già capito cosa vuole. Quando poi cerca il professionista nella sua città, è già pronto a contattare.

**Il funnel si sta accorciando. Chi presidia bene la SEO locale intercetta persone più vicine alla decisione d'acquisto.**

## Il punto

Non sto dicendo che la SEO locale sia semplice o che funzioni senza lavoro costante. Dico che è uno strumento ancora molto efficace, spesso sottovalutato, e che il momento attuale crea opportunità reali per chi decide di investirci.

Se hai un business locale e non hai ancora ottimizzato la tua presenza su Google, stai lasciando traffico qualificato ai competitor.

Vuoi capire come integrare la SEO locale in una strategia di comunicazione più ampia? Trovi il mio approccio nella sezione [servizi](/servizi) e, per le attività della provincia, nella pagina [marketing digitale a Belluno](/belluno).`,
  },
  {
    slug: 'social-media-non-e-strategia',
    title: "Essere sui social non è una strategia",
    excerpt:
      "Avere un profilo Instagram non significa fare marketing. Ti spiego la differenza tra presenza e strategia, e perché la confusione costa cara.",
    category: 'Social Media',
    readTime: '3 min',
    date: '2025-09-15',
    content: `Il brief più comune che ricevo è questo: "Dobbiamo migliorare i nostri social."

Quasi sempre, la conversazione che segue rivela un problema diverso: non i social, ma la mancanza di una strategia di comunicazione.

## La confusione di fondo

Quando parliamo di "fare social", intrecciamo due cose diverse: uno strumento e un obiettivo.

I social media sono uno **strumento**. Come l'email marketing, come la pubblicità online, come il sito web. Sono un canale attraverso cui puoi raggiungere le persone.

Una **strategia di comunicazione** è un'altra cosa. È la risposta alle domande: cosa vuoi comunicare, a chi, con quale obiettivo, con quale tono, in quale momento del funnel.

Puoi usare uno strumento senza avere una strategia. Il risultato sarà casuale.

## Cosa succede senza strategia

Ho visto aziende con profili Instagram da 10.000 follower che non generano nessun contatto commerciale. E ho visto profili da 800 follower che **portano clienti ogni mese.**

La differenza non è la dimensione del pubblico. È **la chiarezza del messaggio** e la coerenza tra chi sei, cosa pubblichi e chi stai cercando di raggiungere.

Senza questa chiarezza pubblichi perché "bisogna essere presenti". Pubblichi quello che ti sembra interessante in quel momento. Cambi registro ogni settimana. Insegui i trend *senza capire se sono rilevanti* per il tuo brand.

Il pubblico non capisce cosa sei. Non si ricorda di te. Non ti segue per un motivo preciso.

## La domanda giusta da fare

Prima di decidere se aprire TikTok, se postare tre volte a settimana o se investire in sponsorizzate, devi rispondere a una domanda sola:

**Cosa vuoi che le persone pensino, sentano o facciano dopo aver interagito con i tuoi contenuti?**

Se non hai una risposta chiara a questa domanda, qualsiasi decisione tattica è prematura.

Se invece hai una risposta ("voglio che capiscano che sono il più competente in questo settore" oppure "voglio che si fidino di me prima ancora di contattarmi") allora puoi scegliere lo strumento giusto, il formato giusto, il tono giusto.

## Il social giusto non esiste

Una delle domande più frequenti: su quale social dovrei essere?

Dipende completamente da chi stai cercando di raggiungere. TikTok e LinkedIn non sono equivalenti. Instagram e Facebook non hanno lo stesso pubblico. Un business B2B e uno B2C non usano gli stessi canali.

**Prima definisci il target. Poi vai dove sta il tuo target.**

## Presenza vs. strategia

Essere "presenti" sui social senza una strategia è **un costo, non un investimento.** Costa tempo per produrre contenuti, costa energie per gestire i commenti, costa attenzione per stare dietro ai cambiamenti degli algoritmi.

Tutto questo costo, senza un ritorno misurabile, genera frustrazione. E spesso porta a smettere proprio quando si stava iniziando a costruire qualcosa.

La differenza tra presenza e strategia è che la seconda ha *un obiettivo chiaro*, una misura del successo e una logica che connette ogni singolo contenuto a quell'obiettivo.

## Cosa fare

Non ti dico di smettere di pubblicare. Ti dico di fermarti un momento prima di farlo e rispondere a queste domande: chi legge quello che pubblichiamo? Cosa vogliamo che pensi di noi? Qual è il passo successivo che speriamo faccia?

Se le risposte cambiano ogni settimana, hai un problema di strategia, non di contenuti.

Vedi come ho affrontato questa sfida per alcuni dei [brand con cui ho lavorato](/lavori). Se hai un'attività in provincia, qui trovi come lavoro come [consulente social media a Belluno](/belluno/social-media).`,
  },
  {
    slug: 'tono-di-voce-dimenticato',
    title: "Il tono di voce è l'identità che tutti dimenticano",
    excerpt:
      "Logo, colori, font: il kit base di ogni brand. Ma il modo in cui parli dice chi sei più di qualsiasi elemento visivo. Perché il tono di voce è il vero differenziatore.",
    metaDescription: 'Logo, colori e font sono il kit base di ogni brand, ma il modo in cui parli dice di più. Perché il tono di voce è il vero differenziatore.',
    category: 'Brand Strategy',
    readTime: '4 min',
    date: '2025-08-30',
    content: `Quando parliamo di identità di brand, la conversazione finisce quasi sempre allo stesso posto: logo, colori, font.

Il manuale del brand viene consegnato. Il team lo adotta. Le presentazioni diventano più coerenti, i post più riconoscibili.

E poi il brand apre la bocca.

## Il punto che manca

Il **tono di voce** è il modo in cui un brand comunica verbalmente: le parole che sceglie, la lunghezza delle frasi, il livello di formalità, l'umorismo (o la sua assenza), la struttura dei testi.

È l'equivalente verbale dell'identità visiva. Ed è sistematicamente trascurato.

Ho visto brand con identità visive impeccabili che usano un linguaggio piatto, generico, **intercambiabile con qualsiasi competitor.** Potrebbe scriverlo chiunque, e spesso è esattamente quello che succede: lo scrive *chiunque sia disponibile quel giorno*.

## Perché il tono di voce è il vero differenziatore

Il tuo logo può assomigliare ad altri. I tuoi colori sono scelti da migliaia di brand. Il tuo prodotto può essere replicato.

**Il modo in cui parli è più difficile da copiare. Perché è una scelta culturale. Riflette chi siete davvero come organizzazione, come pensate, come vi rapportate con il vostro pubblico.**

Pensa ai brand che riconosci anche solo dal testo, senza vedere il logo. Quella riconoscibilità verbale è costruita nel tempo attraverso un tono consistente. Non è un caso. È una scelta.

## Cosa definisce il tono di voce

Non si tratta solo di essere "formali" o "informali". Il tono di voce è un sistema più articolato che include:

**Personalità.** Il brand è autorevole, accessibile, provocatorio, rassicurante? Queste non sono opzioni estetiche: emergono da chi sei e da chi vuoi attrarre.

**Lessico.** Le parole che scegli segnalano appartenenza. Un brand nel settore tech e uno nell'artigianato non usano le stesse parole, anche se parlano alla stessa persona.

**Ritmo.** Frasi brevi e dirette danno un'impressione diversa rispetto a frasi elaborate. Entrambe possono funzionare, ma devono essere una scelta consapevole, non il risultato di chi ha scritto quel giorno.

**Punto di vista.** I brand più memorabili hanno un'opinione. Non sono neutrali. Dicono cosa pensano, anche quando è scomodo.

## L'errore più comune

Il tono di voce viene definito una volta, scritto in un documento e poi **ignorato.**

Il problema è che non può essere delegato a un documento. Deve essere interiorizzato da chi scrive i testi, da chi risponde ai commenti, da chi manda le email commerciali.

Un brand che parla con un tono nei post, un altro nelle email e un altro ancora nelle telefonate di vendita **non ha un'identità coerente.** Ha tre frammenti di identità che si contraddicono.

## Come iniziare

Non serve un lavoro enorme. Inizia con tre cose:

**Definisci cosa NON sei.** I confini negativi sono spesso più utili di quelli positivi. Se sai che il tuo brand non è mai condiscendente, non usa gergo tecnico inaccessibile e non finge entusiasmo che non ha, hai già eliminato molte scelte sbagliate.

**Scrivi esempi concreti.** Non solo aggettivi ("siamo diretti, caldi, professionali") ma frasi reali. "Invece di *Si prega di contattare il nostro servizio assistenza* scriviamo *Scrivici, ti rispondiamo entro 24 ore*."

**Testa con chi scrive davvero.** Il documento di tono di voce deve essere usabile da chi produce i contenuti ogni giorno, non solo da chi lo ha scritto.

## Perché vale l'investimento

Il tono di voce costruisce fiducia nel tempo. Le persone riconoscono il brand, si abituano al suo modo di parlare, si aspettano una certa esperienza.

Quella familiarità, quella sensazione di *«questo brand parla come me»*, è uno degli asset più duraturi che puoi costruire. Ed è uno dei pochi che non puoi comprare con un aumento del budget advertising.

La definizione del tono di voce fa parte del lavoro che svolgo nella [Brand Strategy](/servizi). Se vuoi capire come funziona nel concreto, puoi partire da lì.`,
  },
  {
    slug: 'comparire-risposte-chatgpt',
    title: 'Come far comparire la tua azienda nelle risposte di ChatGPT',
    excerpt:
      "Sempre più persone chiedono direttamente a ChatGPT quale azienda contattare. Ecco cosa puoi fare concretamente per aumentare le probabilità di essere citato, passo dopo passo.",
    metaDescription: 'Sempre più persone chiedono a ChatGPT quale azienda contattare. Cosa puoi fare, passo dopo passo, per aumentare le probabilità di essere citato.',
    category: 'AI & Marketing',
    readTime: '5 min',
    date: '2026-06-16',
    updated: '2026-12-29',
    content: `Per comparire nelle risposte di ChatGPT servono tre cose, in quest'ordine: un sito che i suoi bot possano leggere, pagine con risposte dirette e dati verificabili, e altri siti che parlino di te. Nessuna garantisce il risultato, ma sono le aree su cui puoi intervenire.

Per capire da dove parti, apri ChatGPT e chiedigli di consigliarti un'azienda del tuo settore nella tua città. Fallo più volte: le risposte cambiano.

## Perché succede

ChatGPT, Perplexity e Gemini non funzionano come Google. Non restituiscono una lista di siti da cui scegliere: generano una risposta sintetica, basata su ciò che il modello "conosce". Ossia i dati di addestramento e, per gli strumenti con accesso al web, le fonti che riesce a recuperare in tempo reale.

Se il tuo brand non è mai stato descritto in modo chiaro da fonti che il modello considera attendibili, semplicemente non ha materiale da cui generare una citazione corretta.

**Non è un problema di pubblicità. È un problema di informazioni disponibili e di come sono strutturate.**

## Cosa puoi controllare davvero

Non puoi "pagare" per apparire in una risposta di ChatGPT come fai con gli Ads su Google. Ma puoi influenzare in modo concreto la probabilità di essere citato.

**1. Controlla che i bot possano entrare.** Nel file robots.txt del sito non devono essere bloccati OAI-SearchBot (la ricerca di ChatGPT), ChatGPT-User, PerplexityBot e Claude-SearchBot. Il testo principale deve essere già nella pagina, non caricato dopo via JavaScript. È il primo passo: se una pagina non si legge, il resto non serve.

**2. Scrivi una pagina "Chi siamo" che risponda a domande precise.** Non una descrizione generica ("siamo leader nel settore da 20 anni"), ma fatti verificabili: cosa fai esattamente, per chi, dove operi, da quando. I modelli AI privilegiano informazioni concrete e verificabili rispetto al linguaggio marketing vago.

**3. Aggiungi dati strutturati (schema.org) al tuo sito.** Markup come Organization, LocalBusiness, FAQPage aiutano i sistemi automatici (sia i crawler di Google sia quelli usati per addestrare e aggiornare i modelli AI) a interpretare correttamente chi sei e cosa offri.

**4. Costruisci una sezione FAQ reale.** Le domande frequenti, scritte in modo naturale e con risposte dirette, sono uno dei formati che i modelli generativi "leggono" più facilmente quando devono sintetizzare informazioni su un'azienda.

**5. Cura le menzioni esterne.** Una scheda Google Business completa, un profilo LinkedIn aggiornato, articoli o interviste su testate di settore, una pagina Wikipedia (se applicabile). Su 75.000 marchi analizzati da Ahrefs, le menzioni su altri siti sono il fattore più legato alla presenza nelle AI Overviews di Google: una correlazione, non una prova, ma indica dove guardare.

**6. Sii specifico, non generico.** "Agenzia di marketing a Belluno" è una frase che potrebbe scrivere chiunque. "Consulente che ha seguito 9 brand in settori diversi, dall'inclusione sociale all'e-commerce" è una frase che descrive un'identità riconoscibile. I modelli AI tendono a citare fonti con un profilo distintivo, non intercambiabile.

## Quanto tempo ci vuole

Non c'è un tempo garantito, e diffida di chi te lo promette. Le modifiche al sito si fanno in poche settimane; le AI con ricerca web le vedono quando rileggono le pagine. Quello che un modello ha imparato in addestramento cambia invece solo con i suoi aggiornamenti. La presenza su fonti esterne è la parte più lenta.

## Come misurarlo

La parte più trascurata: quasi nessuno controlla sistematicamente come viene descritto dai motori AI. Per questo nel 2026 ho lavorato nel founding team di **[Citation Rate](https://citationrate.com)**, nato proprio per monitorare nel tempo la "citation rate" di un brand, ovvero quanto spesso, in che contesto e con quale precisione viene citato da ChatGPT, Perplexity e Gemini.

Puoi iniziare anche senza strumenti, con un metodo semplice:

- Scrivi 5-10 domande che farebbe un tuo cliente, senza il nome della tua azienda, e non cambiarle più.
- Ripeti ogni domanda almeno 7 volte per ogni AI: è il minimo consigliato da uno studio dell'Università di San Gallo.
- Segna quante volte compari, in che posizione, chi viene nominato al posto tuo e quali fonti usa l'AI.
- Rifai la prova dopo qualche settimana e ignora gli scarti piccoli.

## E llms.txt?

È un file che offre alle AI una guida al sito in testo semplice. Gli studi che ho usato per la tesi non ne dimostrano un effetto sulla visibilità. Si può aggiungere, costa poco, ma viene dopo tutto il resto.

## Il punto

Essere citati da ChatGPT non è più un dettaglio tecnico per pochi addetti ai lavori. È un canale di visibilità che sta crescendo mentre la SEO tradizionale rimane importante ma non più sufficiente da sola.

Chi inizia a lavorarci ora, in un mercato ancora poco presidiato, costruisce un vantaggio difficile da recuperare in seguito per chi aspetta.

Se vuoi capire come applicare questi principi alla tua azienda, guarda la sezione [GEO Optimization a Belluno](/belluno/geo) o leggi l'approfondimento su [GEO vs SEO](/thinking/geo-vs-seo).

## Fonti

- [Overview of OpenAI crawlers](https://platform.openai.com/docs/bots), documentazione OpenAI su GPTBot e OAI-SearchBot
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google Search Central
- [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), Aggarwal et al. (arXiv, 2023)
- [An Analysis of AI Overview Brand Visibility Factors](https://ahrefs.com/blog/ai-overview-brand-correlation/), Ahrefs (2025)
- [Don't Measure Once: Measuring Visibility in AI Search](https://arxiv.org/abs/2604.07585), Schulte, Bleeker e Kaufmann (preprint, 2026)
- [Schema.org](https://schema.org/), il vocabolario dei dati strutturati
- [IndexNow](https://www.indexnow.org/), il protocollo per segnalare subito le pagine nuove a Bing e agli altri motori`,
  },
];

export function getPost(slug: string): ThinkingPost | undefined {
  return thinkingPosts.find((p) => p.slug === slug);
}
