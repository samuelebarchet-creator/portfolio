export type ProjectLink = {
  website?: string;
  instagram?: string;
  facebook?: string;
  extra?: { label: string; url: string }[];
};

export type InstagramEmbed = {
  url: string;
  caption: string; // usato come aria-label per accessibilità, l'embed IG non porta alt text
};

export type Project = {
  slug: string;
  year: string;
  company: string;
  role: string;
  /** Contributo strategico mostrato sulle card (home e /lavori); il ruolo formale resta nella pagina progetto. */
  focus: string;
  description: string;
  metaDescription?: string;
  /** Overrides the default "<company>: caso studio" title when the page ranks for the client's own name. */
  seoTitle?: string;
  tag: string;
  fullDescription: string;
  deliverables: string[];
  results: string[];
  color: string;
  logoSrc?: string;
  images?: { src: string; alt?: string; width: number; height: number }[];
  instagramEmbeds?: InstagramEmbed[];
  links?: ProjectLink;
};

export const projects: Project[] = [
  {
    slug: 'braghes',
    year: '2024',
    company: "Braghe's",
    role: 'Brand Strategist',
    focus: 'Posizionamento, tono di voce e identità',
    description: 'Brand di abbigliamento accessibile per persone in carrozzina.',
    metaDescription: "Brand Strategy per Braghe's, abbigliamento accessibile per persone in carrozzina: posizionamento, tone of voice e identità di marca nel fashion inclusivo.",
    tag: 'Fashion · Accessibilità',
    fullDescription:
      "Braghe's è un progetto di abbigliamento progettato per rispondere a esigenze concrete di **persone con disabilità motorie**, trasformando un capo funzionale in uno strumento di **autonomia e identità**. Il settore della moda inclusiva è ancora poco presidiato: la maggior parte dei brand ignora questo segmento o lo tratta come un'aggiunta marginale. Braghe's nasce con l'obiettivo opposto: mettere la **disabilità al centro del design**, non come limite ma come punto di partenza creativo. Il lavoro si è concentrato sulla costruzione del brand e del suo linguaggio: definire un **posizionamento coraggioso e non convenzionale**, sviluppare un tono di voce autentico e coerente con la community di riferimento, tradurre esigenze reali in comunicazione di marca riconoscibile. Un progetto dove il **brand diventa veicolo di visibilità e consapevolezza** su un tema che il mainstream fatica ancora ad affrontare con serietà.",
    deliverables: [
      'Definizione del posizionamento',
      'Sviluppo tone of voice',
      'Brand identity & linguaggio visivo',
      'Narrazione e storytelling',
      'Comunicazione social e campagne',
    ],
    results: [],
    color: '#C1392B',
    logoSrc: '/logos/braghes.png',
    images: [
      { src: '/projects/braghes/braghes-1.jpg', alt: "Uomo in carrozzina con jeans Braghe's, appoggiato al portone di un edificio storico", width: 1066, height: 1600 },
      { src: '/projects/braghes/braghes-2.jpg', alt: "Dettaglio dell'etichetta rossa Braghe's cucita sui jeans di una persona seduta in carrozzina", width: 1066, height: 1600 },
      { src: '/projects/braghes/braghes-3.jpg', alt: "Tre persone in carrozzina con t-shirt Braghe's, affiancate in un capannone luminoso", width: 1600, height: 1066 },
      { src: '/projects/braghes/braghes-4.jpg', alt: "Ragazza in carrozzina che indossa t-shirt Braghe's e jeans, ritratta in interno", width: 1066, height: 1600 },
      { src: '/projects/braghes/braghes-5.jpg', alt: "Un uomo spinge la carrozzina di una ragazza lungo il viale di un parco; sui jeans di lei l'etichetta rossa Braghe's", width: 1600, height: 1066 },
    ],
    links: {
      website: 'https://braghes.sedutosrl.com/',
      instagram: 'https://www.instagram.com/braghes_it/',
      facebook: 'https://www.facebook.com/people/Braghes/61558409318175/',
    },
  },
  {
    slug: 'rc-ricambi',
    year: '2025',
    company: 'RC – Ricambi per Carrozzine',
    role: 'Digital Strategist',
    focus: 'Posizionamento e linguaggio di prodotto',
    description: 'E-commerce di componenti per mobilità accessibile.',
    metaDescription: 'Digital Strategy per RC – Ricambi per Carrozzine, e-commerce per la mobilità accessibile: customer journey, funnel di acquisto e comunicazione prodotto.',
    tag: 'E-commerce · Accessibilità',
    fullDescription:
      "RC è un **e-commerce specializzato nella vendita di ricambi per carrozzine manuali**, con l'obiettivo di rendere componenti tecnici più accessibili, chiari e acquistabili online. Il mercato dei ricambi per mobilità accessibile è frammentato: i prodotti esistono, ma trovarli, confrontarli e acquistarli richiede spesso un percorso complicato che scoraggia l'utente finale. RC nasce per eliminare questa frizione. Il lavoro ha riguardato la dimensione strategica e comunicativa del progetto: analisi approfondita della **customer journey e del funnel di acquisto**, supporto alla definizione del posizionamento **\"Reale Convenienza\"**, ottimizzazione della comunicazione prodotto e delle categorie, semplificazione del linguaggio commerciale per rendere le specifiche tecniche comprensibili anche a chi non è esperto del settore. Un intervento focalizzato su **chiarezza, conversione** e miglioramento concreto dell'esperienza utente lungo tutto il percorso d'acquisto.",
    deliverables: [
      'Analisi customer journey e funnel',
      'Supporto al posizionamento',
      'Ottimizzazione comunicazione prodotto',
      'Semplificazione linguaggio commerciale',
      'Strategia editoriale e-commerce',
    ],
    results: [],
    color: '#3D5C35',
    images: [
      { src: '/projects/rc/rc-1.jpg', alt: "Uomo in carrozzina sorridente che porge un componente verso l'obiettivo, davanti a un muro con murale geometrico", width: 1600, height: 1066 },
      { src: '/projects/rc/rc-2.jpg', alt: 'Meccanico in carrozzina con salopette da lavoro accanto a un carrello porta-attrezzi rosso', width: 1600, height: 1066 },
      { src: '/projects/rc/rc-3.jpg', alt: 'Uomo in carrozzina che regge due cerchi di ricambio per carrozzina, uno per mano, davanti a un murale colorato', width: 1600, height: 1066 },
      { src: '/projects/rc/rc-4.jpg', alt: 'Tre persone in carrozzina affiancate su un piazzale alberato, ritratte insieme', width: 1600, height: 1066 },
    ],
    links: {
      website: 'https://ricambicarrozzine.it/',
      instagram: 'https://www.instagram.com/ricambi_per_carrozzine',
      facebook: 'https://www.facebook.com/profile.php?id=61576259998563',
    },
  },
  {
    slug: 'programma-formula',
    year: '2026',
    company: 'Programma Formula',
    role: 'Social Media Manager & Content Strategist',
    focus: 'Concept e tono della campagna',
    description: "Campagna di raccolta fondi per l'Unità Spinale, CROSSabili × CESVI.",
    metaDescription: "Content Strategy per Programma Formula, raccolta fondi per l'Unità Spinale con CROSSabili, CESVI e Intesa Sanpaolo: concept, script video e storytelling.",
    tag: 'Social Campaign · Non-profit',
    fullDescription:
      "Formula è una **campagna di comunicazione sociale** nata dalla collaborazione tra CROSSabili e CESVI, con il sostegno di Intesa Sanpaolo, per raccogliere fondi a favore delle unità spinali e dei percorsi di autonomia per persone con disabilità. La sfida comunicativa era duplice: sensibilizzare un pubblico ampio su un tema poco conosciuto e trasformare quella consapevolezza in **azione concreta**: una donazione, una condivisione, un coinvolgimento. Il lavoro si è concentrato sulla costruzione narrativa della campagna: sviluppo del **concept comunicativo**, scrittura degli **script video ufficiali**, definizione del tono emotivo coerente tra tutti i materiali, progettazione del flusso comunicativo multicanale dalla prima impression alla call to action. Un progetto dove la **precisione narrativa** fa la differenza tra una campagna che muove le persone e una che scivola via.",
    deliverables: [
      'Sviluppo concept comunicativo',
      'Script video ufficiali',
      'Definizione del tono emotivo',
      'Flusso comunicativo multicanale',
      'Materiali campagna fundraising',
    ],
    results: [],
    color: '#2C6B9E',
    links: {
      extra: [
        { label: 'Campagna ForFunding', url: 'https://www.forfunding.intesasanpaolo.com/DonationPlatform-ISP/nav/progetto/unita-spinale' },
        { label: 'Comunicato Intesa Sanpaolo', url: 'https://group.intesasanpaolo.com/it/newsroom/comunicati-stampa/2026/01/intesa-sanpaolo-sostiene-la-raccolta-fondi--unita-spinale--ritro' },
      ],
    },
  },
  {
    slug: 'citation-rate',
    year: '2026',
    company: 'Citation Rate',
    role: 'Founding team & Backend Developer (2026)',
    focus: 'Sviluppo di AVI: misurare la visibilità dei brand nelle AI',
    description: 'Sviluppo SaaS: uno dei sistemi interni della suite di controllo.',
    metaDescription: 'Sviluppo SaaS per Citation Rate, piattaforma per la visibilità dei brand nei sistemi AI: sviluppo di AVI, uno dei sistemi della suite di controllo.',
    tag: 'AI · SaaS · Sviluppo',
    fullDescription:
      "Citation Rate è una **piattaforma SaaS focalizzata sulla visibilità dei brand nei sistemi di intelligenza artificiale** (ChatGPT, Perplexity, Google AI Overview) e nei nuovi ecosistemi di ricerca che stanno ridefinendo come le persone trovano informazioni e scelgono i brand. Nel 2026 ho fatto parte del founding team, fino a dicembre. Il mio contributo è stato sul lato **sviluppo**: ho lavorato alla costruzione di **uno dei due sistemi interni della suite di controllo**, l'**AVI**, il modulo che **recupera e struttura le informazioni dal sito citationrate.com** per alimentare le analisi della piattaforma. Un lavoro tecnico su **raccolta dati, integrazione e affidabilità del sistema**, all'intersezione tra **intelligenza artificiale, dati e prodotto SaaS**.",
    deliverables: [
      'Sviluppo di un sistema interno della suite (AVI)',
      'Recupero e strutturazione dei dati da citationrate.com',
      'Integrazione con la piattaforma SaaS',
      'Affidabilità e manutenzione del sistema',
    ],
    results: [],
    color: '#1A3A6B',
    links: {
      website: 'https://www.citationrate.com/',
      instagram: 'https://www.instagram.com/citationrate',
      facebook: 'https://www.facebook.com/profile.php?id=61586232725287',
    },
  },
  {
    slug: 'crossabili',
    year: '2022',
    company: 'CROSSabili',
    role: 'Social Media Manager, Content Strategist & Community Manager (volontario)',
    focus: 'Narrazione e voce della community',
    description: 'Community e organizzazione per inclusione e accessibilità.',
    metaDescription: 'Content Strategy e Community Management per CROSSabili, no-profit per inclusione e accessibilità: campagne social, storytelling e comunicazione eventi.',
    tag: 'Non-profit · Community',
    fullDescription:
      "CROSSabili è una **realtà attiva nel mondo dell'inclusione e della disabilità**, con progetti sportivi, eventi sul territorio e un'identità costruita intorno alla partecipazione e alla comunità. La comunicazione di un'organizzazione no-profit ha dinamiche diverse dal mondo commerciale: le persone non seguono per un prodotto, ma per un **senso di appartenenza e una visione condivisa**. Il contributo si è concentrato sulla comunicazione e sullo storytelling: sviluppo di **contenuti per campagne social e iniziative di sensibilizzazione**, adattamento del linguaggio ai diversi formati comunicativi (Instagram, eventi, materiali cartacei), costruzione di una narrazione coerente e **community-driven** capace di coinvolgere sia chi vive la disabilità in prima persona sia chi la incontra per la prima volta. Un lavoro orientato a rendere la comunicazione più **autentica, partecipativa e accessibile** per una comunità che merita visibilità.",
    deliverables: [
      'Contenuti per campagne social',
      'Adattamento del linguaggio ai formati',
      'Narrazione community-driven',
      'Comunicazione eventi e progetti',
      'Supporto alla crescita organica',
    ],
    results: [
      'CROSSabili Show 2025: 1,77 milioni di impression e 546.000 persone raggiunte tra Facebook, Instagram e YouTube (organico e a pagamento)',
      'CROSSabili Show 2026: 1,19 milioni di visualizzazioni e 440.000 persone raggiunte sui social',
    ],
    color: '#3D5C35',
    logoSrc: '/logos/crossabili.png',
    images: [
      { src: '/projects/crossabili/crossabili-1.jpg', alt: 'Pilota in sella a una moto adattata a tre ruote durante un evento CROSSabili', width: 1600, height: 1066 },
      { src: '/projects/crossabili/crossabili-2.jpg', alt: 'Volontari CROSSabili aiutano un ragazzo a salire su una moto adattata durante una giornata di prove', width: 1600, height: 1067 },
      { src: '/projects/crossabili/crossabili-3.jpg', alt: 'Stuntman in impennata su una moto davanti al pubblico di un evento CROSSabili', width: 1600, height: 1066 },
      { src: '/projects/crossabili/crossabili-4.jpg', alt: 'Due motociclisti salutano il pubblico dalla sella durante un evento CROSSabili', width: 1600, height: 1067 },
      { src: '/projects/crossabili/crossabili-5.jpg', alt: 'Moto adattata in impennata controluce davanti agli spettatori di un evento CROSSabili', width: 1600, height: 1066 },
    ],
    links: {
      website: 'https://www.crossabili.it/',
      instagram: 'https://www.instagram.com/crossabili/',
      facebook: 'https://www.facebook.com/CROSSabili',
    },
  },
  {
    slug: 'vyst',
    year: '2026',
    company: 'VYST',
    role: 'Social Media Manager',
    focus: 'Linea editoriale e posizionamento sui social',
    description: "Gestione e ottimizzazione social per un'azienda di produzione video.",
    seoTitle: 'VYST: i social di una casa di produzione video — caso studio',
    metaDescription: 'Come ho gestito i social di VYST, casa di produzione video: linea editoriale, pagine Meta e LinkedIn e video adattati a ogni formato. Il caso studio.',
    tag: 'Social Media · Video Production',
    fullDescription:
      "VYST è un'**azienda di produzione video**. Ho preso in mano la gestione della loro presenza social con un obiettivo preciso: **ottimizzare i contenuti per Meta e LinkedIn**. Il lavoro si è concentrato sull'adattare formati e linguaggio ai due canali (più immediato e visivo su Meta, più professionale e B2B su LinkedIn), sulla costruzione di una **linea editoriale coerente** e sulla valorizzazione della qualità produttiva in contenuti pensati per la fruizione social. Un lavoro di **social media management** orientato a tradurre il valore dei video in presenza, riconoscibilità e **crescita organica** sui canali giusti.",
    deliverables: [
      'Gestione pagine social (Meta, LinkedIn)',
      'Ottimizzazione dei contenuti per canale',
      'Linea editoriale e piano contenuti',
      'Adattamento dei formati video per il social',
      'Crescita organica e posizionamento',
    ],
    results: [],
    color: '#4A4A3A',
    logoSrc: '/logos/vyst.png',
    links: {
      website: 'https://www.vyst.it/',
      instagram: 'https://www.instagram.com/vyst_video/',
    },
  },
  {
    slug: 'allfit',
    year: '2026',
    company: 'All Fit',
    role: 'Marketing Manager esterno (da gennaio 2027), prima referente comunicazione',
    focus: 'Posizionamento, tono di voce e lancio di un nuovo club',
    description: 'Palestre tra Belluno e Treviso: strategia, contenuti e lancio di un nuovo club, in rapporto diretto con la proprietà.',
    seoTitle: 'Marketing per palestre a Belluno: il caso All Fit',
    metaDescription: 'Comunicazione per All Fit, catena di palestre tra Belluno e Treviso: posizionamento, contenuti video, lancio di un nuovo club e materiali OOH.',
    tag: 'Fitness · Local Business',
    fullDescription:
      "All Fit è una catena di palestre tra Belluno e Treviso: Belluno, Sedico, Trichiana e il nuovo club di Ponte di Piave (TV). Dal 2026 ne curo la comunicazione: strategia, contenuti, copy e materiali OOH, in rapporto diretto con la proprietà e in coordinamento con chi gestisce le campagne. **Da gennaio 2027 sono il marketing manager esterno.** Il lavoro parte dal posizionamento **\"Accessibile, non low cost\"**, con un tono di voce anti-scusa e incoraggiante e un sistema visivo dark-first con giallo acido. Include il coordinamento di formati ricorrenti (talking-head con il founder, interviste agli istruttori), messaggi e creatività distinti per i tre obiettivi delle campagne, e il lancio del quarto club, aperto a ottobre 2026, con una meccanica promozionale dedicata.",
    deliverables: [
      'Brand positioning e tone of voice',
      'Sistema visivo dark-first (Bebas Neue / Acumin Pro)',
      'Produzione contenuti social ricorrenti e rotazione editoriale mensile',
      'Copywriting e sceneggiatura video strutturata',
      'Strategia e produzione lancio nuovo club (Ponte di Piave)',
      'Messaggi e creatività per le campagne su tre obiettivi (awareness, lead gen, local belonging)',
      'Lettura dei dati di Instagram, Facebook e sito (GA4)',
      'Materiali OOH: grafica bus e led wall',
    ],
    results: [
      '1,35 milioni di visualizzazioni su Instagram dal 12 settembre al 28 dicembre 2026',
      'Il reel più visto del periodo: 68.000 visualizzazioni, 48.000 persone raggiunte e 666 condivisioni',
    ],
    color: '#F1E116',
    logoSrc: '/logos/allfit.png',
    instagramEmbeds: [
      {
        url: 'https://www.instagram.com/p/Dc_YbxvMSFJ/',
        caption: 'Formato talking-head: intervista con il founder di All Fit',
      },
      {
        url: 'https://www.instagram.com/p/DdJyqYFMc4W/',
        caption: 'Contenuto social a tema estivo per All Fit',
      },
      {
        url: 'https://www.instagram.com/p/DdTgEkrFYUa/',
        caption: 'Creatività OOH per led wall — campagna All Fit',
      },
    ],
    links: {
      website: 'https://all-fit.it/',
      instagram: 'https://www.instagram.com/allfit_official/',
      facebook: 'https://www.facebook.com/AllFitYourFamily/',
      extra: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/company/all-fit-srl/' }],
    },
  },
  {
    slug: 'giamper',
    year: '2026',
    company: 'Giamper',
    role: 'LinkedIn & Content Strategist',
    focus: 'Presenza LinkedIn in inglese per il mercato DACH',
    description: 'Distributore bellunese di componenti elettronici: LinkedIn in inglese per Germania, Austria e Svizzera.',
    metaDescription: 'LinkedIn B2B per Giamper, distributore di componenti elettronici di Belluno: piano editoriale, testi in inglese e pubblicazione per il mercato DACH.',
    tag: 'B2B · Elettronica',
    fullDescription:
      "Giamper distribuisce **componenti elettronici ed elettromeccanici da Belluno** da oltre 35 anni. Nel 2026 l'azienda ha aperto ai mercati di **Germania, Austria e Svizzera** e ha scelto LinkedIn per farsi conoscere. Il lavoro parte da una differenza concreta: Giamper non compete su prezzo o ampiezza di catalogo, ma sulla **reattività e su una persona che prende in carico il problema**. Chi legge è un ingegnere o un responsabile acquisti, quindi il tono è tecnico e senza frasi da pubblicità. Curo piano editoriale, testi in inglese e pubblicazione, in un progetto coordinato da Daniil Kopiev.",
    deliverables: [
      'Piano editoriale mensile',
      'Testi in inglese per la pagina aziendale e i profili del team',
      'Programmazione e pubblicazione su LinkedIn',
      'Racconto di fiere ed eventi di settore',
      'Monitoraggio delle interazioni e report',
    ],
    results: [],
    color: '#5B8DB8',
    links: {
      website: 'https://www.giamper.com/',
    },
  },
  {
    slug: '3d-axis',
    year: '2026',
    company: '3D Axis',
    role: 'Social Media & Content Strategist',
    focus: 'Strategia editoriale e lettura dei risultati',
    description: 'Rivenditore italiano di stampanti 3D: strategia social, copywriting e reportistica performance.',
    metaDescription: 'Social e Content Strategy per 3D Axis, rivenditore di stampanti 3D: Instagram e Facebook, copywriting, piano editoriale B2C, B2B e scuole, report mensili.',
    tag: 'E-commerce · Retail',
    fullDescription:
      "3D Axis è un rivenditore italiano di stampanti 3D con più punti vendita fisici e vendita online su scala nazionale. Da giugno a dicembre 2026 mi sono occupato della gestione end-to-end di Instagram e Facebook: dall'ideazione dei contenuti — spesso a partire da note vocali o appunti informali — fino alla copy finale pronta per la pubblicazione, con un tone of voice preciso: **\"makers before sellers\"**, diretto, caldo, non commerciale. La pianificazione editoriale copriva sia il pubblico B2C (maker privati) sia i segmenti B2B e scuole, con un focus dedicato su carta del docente e bonus docenti. Il lavoro includeva anche il customer care sui social e la reportistica mensile delle performance.",
    deliverables: [
      'Strategia social e produzione contenuti Instagram/Facebook',
      'Copywriting: script video, caption, carousel',
      'Pianificazione editoriale strutturata (pillar tematici, hook, KPI)',
      'Content per pubblico B2C, B2B e scuole (carta del docente)',
      'Customer care social',
      'Report mensili di performance (breakdown per post, confronti mese su mese)',
    ],
    results: [],
    color: '#FC7825', // arancione brand; alternativa viola #9066A8
    logoSrc: '/logos/axis.png',
    instagramEmbeds: [
      {
        url: 'https://www.instagram.com/p/DZZHn-eIh4Y/',
        caption: 'Contenuto Instagram per 3D Axis — stampa 3D e community maker',
      },
      {
        url: 'https://www.instagram.com/p/Dclvg8jjd63/',
        caption: 'Contenuto Instagram per 3D Axis — stampa 3D e community maker',
      },
      {
        url: 'https://www.instagram.com/p/DcEVnl3iY4T/',
        caption: 'Contenuto Instagram per 3D Axis — stampa 3D e community maker',
      },
    ],
    links: {
      website: 'https://3daxis.it/',
      instagram: 'https://www.instagram.com/3daxis.shop/',
      facebook: 'https://www.facebook.com/3daxis.shop/',
      extra: [{ label: 'LinkedIn', url: 'https://it.linkedin.com/company/3daxis' }],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
