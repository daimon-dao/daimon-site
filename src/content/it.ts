// Italian copy — courtesy version; English (en.ts) is the reference.
// Source: docs/VETRINA_TESTI.md in the contracts repo, "IT — la pagina".
// Later edits are made here.
import { links } from "@/links";
import { sections } from "./sections";
import type { SiteCopy } from "./types";

export const it: SiteCopy = {
  lang: "it",
  path: "/it",
  meta: {
    description:
      "Un protocollo che non appartiene a nessuno. Non promette rendimenti. Garantisce regole.",
  },
  ui: {
    sections: "Sezioni",
    language: "Lingua",
    theme: "Cambia tema chiaro o scuro",
    footerLinks: "Collegamenti a piè di pagina",
    constants: "Le regole scritte nel codice",
    currentStage: "fase attuale",
  },
  nav: [
    { label: "Perché esiste", href: `#${sections.why}` },
    { label: "Il nome è l'architettura", href: `#${sections.name}` },
    { label: "Le prove", href: `#${sections.proofs}` },
    { label: "Dove siamo", href: `#${sections.status}` },
  ],

  opening: {
    title: "Daimon",
    tagline: "Un protocollo che non appartiene a nessuno.",
    lead:
      "Non ha un proprietario, non ha un amministratore, non ha una funzione di emissione. Le commissioni vanno a chi detiene, a chi mette in staking e a una treasury che solo un voto può aprire. Ogni parametro, e il codice stesso del token, può essere cambiato solo da un voto pubblico seguito da sette giorni allo scoperto — da chiunque, incluse le persone che l'hanno costruito, oppure da nessuno.",
    sub: "Non promette rendimenti. Garantisce regole.",
    ctaApp: { label: "Apri l'app", href: links.app },
    ctaPaper: { label: "Leggi il protocol paper", href: links.protocolPaper },
  },

  constants: [
    { value: "0", label: "proprietari" },
    { value: "21", unit: "mld", label: "floor della supply" },
    { value: "7", unit: "giorni", label: "su ogni decisione" },
    { value: "2", unit: "su 3", label: "firme del guardian" },
    { value: "36", unit: "mesi", label: "durata del guardian" },
    { value: "10", unit: "%", label: "tetto delle fee" },
  ],

  why: {
    heading: "Il problema non è mai stato l'asset",
    paragraphs: [
      "La maggior parte dei token nasce con un proprietario: un account che può cambiare le commissioni, bloccare i trasferimenti, prelevare fondi, in molti casi emettere nuovi token. Quei poteri non sono nascosti — sono scritti nel contratto, visibili a chiunque lo legga. La domanda è cosa si frappone tra quei poteri e il loro abuso, e quasi sempre la risposta è: le intenzioni del proprietario. Nient'altro.",
      "Non è una critica all'onestà di qualcuno. È un'osservazione sulla struttura. Un sistema la cui sicurezza dipende dalla buona fede continuata di una sola chiave privata non è un sistema sicuro: è una scommessa su una persona. E una scommessa che paga regolarmente per due anni resta una scommessa.",
      "Lo schema non è esclusivo delle cripto. Le decisioni che determinano il valore dei risparmi delle persone comuni vengono prese da istituzioni che non consultano chi ne subisce gli effetti e che si spiegano dopo. L'inflazione è l'esempio più chiaro: non un fenomeno naturale, ma una decisione presa da poche persone, il cui effetto è ridurre il valore dei risparmi di tutti gli altri.",
      "Esiste una forma di dissenso che consiste nel chiedere a chi comanda di comportarsi diversamente. Ne esiste un'altra che consiste nel costruire qualcosa che non ne abbia bisogno. Questo progetto è del secondo tipo.",
    ],
  },

  name: {
    heading: "Il nome è l'architettura",
    intro: [
      "Nella Grecia antica il *daimon* non era un demone. Era uno spirito guida che abitava tra gli dèi e i mortali — né sopra l'umanità né sotto, ma accanto. La parola deriva da un verbo che significa *dividere, spartire una parte*.",
      "Questo protocollo non è stato costruito e poi chiamato così. È il concetto ad aver prodotto il progetto, e dove i due sono entrati in conflitto durante lo sviluppo, ha vinto il concetto. Quattro letture, quattro meccanismi:",
    ],
    readings: [
      {
        text: "**Assegna a ciascuno la sua parte.** Una parte delle commissioni va a chi detiene, una a chi blocca, una a una treasury governata dal voto, e una è riservata a ricomprare e bruciare supply. Nessuna quota è riservata a un proprietario o al team.",
      },
      {
        text: "**Socrate — un freno, non un comando.** Il suo *daimonion* non gli diceva mai cosa fare; lo fermava soltanto. Il timelock non ha alcuna opinione sulla proposta che gli passa attraverso: il suo intero contributo è un rifiuto condizionato dal tempo.",
        code: "if (block.timestamp < op.readyTimestamp) revert TooEarly();",
      },
      {
        text: "**Platone — la guida è scelta prima che sorga la questione.** Il potere di voto è misurato all'ultimo blocco sigillato prima che la proposta esistesse. L'influenza comprata dopo, anche nello stesso blocco, non conta nulla.",
      },
      {
        text: "**Eraclito — due volte.** *Il carattere è destino*: nessuno governa il protocollo dall'alto: il solo ruolo che può cambiarlo è di un contratto, che esegue ciò che la community ha già deciso. Un guardian può solo bloccare: mettere in pausa il token o annullare una decisione, fino al 2029. Non può spostare fondi, cambiare una regola né approvare qualcosa. E *tutto scorre*: pochi limiti sono scritti nel codice stesso — nessuna emissione, un floor di 21 miliardi, un tetto delle fee, un ritardo obbligatorio — perché tutto il resto possa muoversi al loro interno. Nessuna impostazione li tocca. Per cambiare quelli del token servirebbero un codice nuovo, un voto pubblico e sette giorni allo scoperto.",
      },
    ],
    more: {
      label: "La lettura completa, con il codice di ciascuna: protocol paper, Sezione 2",
      href: links.protocolPaperSection2,
    },
  },

  proofs: {
    heading: "Non fidatevi di questa pagina",
    intro: "Tutto quello che c'è scritto sopra o è vero sulla chain, o non lo è. Ecco come verificarlo:",
    items: [
      {
        icon: "audit",
        text: "**Audit indipendente — il report è pubblico, integrale.** 37 problemi trovati: uno critico, uno alto, sette medi, dodici bassi, sedici informativi. Ventinove corretti nel codice, otto accettati con motivazione scritta — pubblicati anche quelli, con il perché.",
        link: { label: "Il report", href: links.auditReport },
      },
      {
        icon: "frozen",
        text: "**Contratti congelati, 203 test.** Il codice deployato è identico byte per byte al tag auditato, e ogni contratto è verificato su BscScan e Sourcify. La suite di test è pubblica e chiunque può eseguirla, e la differenza rispetto a quel tag viene verificata vuota prima di ogni pubblicazione.",
        link: { label: "Il repository e il tag", href: links.repositoryTag },
      },
      {
        icon: "rehearsed",
        text: "**Provato prima di essere lanciato.** Trentuno scenari su un fork locale, poi un deploy completo su una chain di prova pubblica — con un ciclo di governance intero in tempo reale: proposta, voto, coda, sette giorni veri di attesa, esecuzione. Ogni transazione registrata in un registro pubblico, deviazioni comprese.",
        link: { label: "I registri", href: links.journals },
      },
      {
        icon: "monitor",
        text: "**Un monitor che osserva e non può toccare.** Sola lettura, nessuna chiave privata, su un server tutto suo. Riporta lo stato del protocollo ogni sei ore e suona quando cambia qualcosa che non dovrebbe.",
        link: { label: "La specifica", href: links.monitorSpec },
      },
      {
        icon: "contracts",
        text: "**I contratti.** Leggeteli, o leggete cosa ci hanno trovato altri.",
        link: { label: "I contratti", href: links.contracts },
      },
    ],
  },

  status: {
    heading: "A che punto è",
    stages: [
      {
        label: "Fatto",
        text: "audit esterno concluso e pubblicato · contratti congelati · due prove generali complete, la seconda su chain pubblica · deploy su BNB Smart Chain mainnet, ogni contratto verificato · il guardian: due firme su tre, poteri solo negativi, in scadenza 36 mesi dopo il lancio · migrazione chiusa il 28 dicembre 2026: DMX non si converte più in DMN",
        links: { 5: { label: "Il contratto di migrazione", href: links.migrationContract } },
      },
      {
        label: "Ora",
        text: "il primo voto pubblico è in vigore: dal 29 novembre 2026 la parte delle commissioni destinata alle entrate va per il 60% a chi è in staking e per il 40% alla treasury · nulla esce dalla treasury senza un altro voto pubblico e sette giorni di attesa",
        links: { 0: { label: "La proposta", href: links.g1Proposal } },
      },
      {
        label: "Poi",
        text: "moduli di servizio, ciascuno auditato separatamente prima del deploy",
      },
    ],
    current: 1,
    note: "Nessuna data per ciò che viene dopo. Ogni passo dipende da un voto pubblico e dai sette giorni che lo precedono.",
    closing: "**La destinazione non è fissa. Il metodo sì.**",
  },

  faq: {
    heading: "Cosa Daimon non è.",
    items: [
      {
        question: "È un investimento?",
        answer:
          "Non è un prodotto d'investimento e non promette rendimenti: una supply che si riduce non aumenta meccanicamente il valore.",
      },
      {
        question: "Chi può aiutarmi se qualcosa va storto?",
        answer:
          "Le regole cambiano solo con un voto pubblico e sette giorni di attesa. Nessuno può intervenire per aiutarvi: non esiste un'assistenza che annulli una transazione o recuperi una chiave persa.",
      },
      {
        question: "Il codice è sicuro?",
        answer: "Il codice è stato auditato; non è perfetto.",
      },
    ],
    terms: { label: "Avvertenze complete", href: links.terms },
  },

  footer: {
    nav: [
      { label: "Protocol paper", href: links.protocolPaper },
      { label: "GitHub", href: links.github },
      { label: "X", href: links.x },
      { label: "Telegram", href: links.telegram },
      { label: "Avvertenze legali", href: links.terms },
      { label: "Contatto: info@daimon.money", href: links.contact },
    ],
    official:
      "**L'unico indirizzo ufficiale è daimon.money. L'app vive su app.daimon.money. Qualsiasi altra cosa non siamo noi.**",
    disclaimer:
      'Daimon è software sperimentale open source fornito "così com\'è", senza garanzie. Nulla qui è un\'offerta, una sollecitazione o una consulenza finanziaria. Interagite direttamente con smart contract su una blockchain pubblica, a vostro rischio. Gli asset digitali possono perdere tutto il loro valore. Dove questa pagina e il codice distribuito non concordano, l\'unica autorità è il codice.',
  },
};
