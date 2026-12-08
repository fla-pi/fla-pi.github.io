/* =====================================================================
   PUBBLICAZIONI E PRESENTAZIONI — unica fonte per:
   publications.html, conference_presentations.html e il CV stampabile.

   Per aggiungere una voce copia un blocco { ... }, incollalo in cima
   alla sua sezione e cambia i campi. Campi facoltativi:
     doi:   "10.xxxx/..."          → link DOI
     pdf:   "papers/file.pdf"      → link PDF
     oa:    true                   → etichetta "open access"
     note:  "Non peer-reviewed"    → etichetta grigia
     links: [["Slides","abstracts/x.pdf"], ...]   → link extra
   Usa l'HTML normale per il corsivo: <i>...</i>
   ===================================================================== */

const PUBLICATIONS = {

  "Journal articles": [
    { authors: "Troncone, L. & Pisciotta, F.", year: "2026",
      title: "Intensificazione verbale con -<i>issimo</i>? Uno studio sull’italiano digitato.",
      venue: "<i>Testi e linguaggi</i> 20. 209–231",
      doi: "10.57571/122480", oa: true, pdf:"papers/Troncone_Pisciotta_2026.pdf" },

    { authors: "Pisciotta, F.", year: "2026",
      title: "How can one be “half headless”? The interaction of scalar features and constructional semantics in Italian approximating [Half + Adj] constructions.",
      venue: "<i>Lingue e Linguaggio</i> 25(1). 155–184.",
      doi: "10.1418/121393" },

    { authors: "Pisciotta, F.", year: "2026",
      title: "Beyond competition: dynamics of constructional interaction between HALFNESS evaluative constructions in Italian.",
      venue: "<i>Folia Linguistica</i> 60(2). 935–971.",
      doi: "10.1515/flin-2025-0116", oa: true, pdf: "papers/Pisciotta_2026.pdf" },

    { authors: "Pisciotta, F.", year: "2025",
      title: "Construction Grammar meets Graph Theory: A network analysis of the relational behavior of Italian psych-predicates.",
      venue: "<i>Constructions</i> 17.",
      doi: "10.24338/cons-737", oa: true, pdf: "papers/Pisciotta_2025b.pdf" },

    { authors: "Pisciotta, F.", year: "2024",
      title: "When constructional choice is a matter of context: <i>sembrare</i>-constructions across a continuum of text genres.",
      venue: "<i>CogniTextes</i> 25.",
      doi: "10.4000/12rcy", oa: true, pdf: "papers/Pisciotta_2024.pdf" },

    { authors: "Beccaria, F., Cristiano, A., Pisciotta, F., Usardi, N., Borgogni, E., Galletti, F., Corsi, G., Gregori, L. & Gagliardi, G.", year: "2024",
      title: "DILLo: an Italian lexical database for Speech-Language Pathologists.",
      venue: "<i>Language Resources and Evaluation</i> 59. 391–411.",
      doi: "10.1007/s10579-024-09722-2", oa: true, pdf: "papers/Beccaria_et_al_2024.pdf" }
  ],

  "Book chapters": [
    { authors: "Troncone, L. & Pisciotta, F.", year: "in press",
      title: "Percorsi di grammaticalizzazione e pragmaticalizzazione: <i>mi sa</i> in microdiacronia.",
      venue: "In <i>Grammaticalizzazione. Atti del LVIII Congresso internazionale di studi della Società di Linguistica Italiana, L’Aquila, 11–13 settembre 2025</i>. Milano: Officinaventuno." },

    { authors: "Pisciotta, F., Troncone, L., Alfano, I., Buoniconto, A., Di Paola, G., Pisegna, G., Sammarco, C., Sansò, A. & Voghera, M.", year: "accepted",
      title: "Segnali discorsivi e tipi di testo: uno studio <i>corpus-based</i> a partire da COSÌ.",
      venue: "In <i>L’interazione comunicativa: relazioni, pratiche, prospettive. Atti del XXVI Congresso Internazionale AItLA</i>. Milano: Officinaventuno." },

    { authors: "Iacobini, C. & Pisciotta, F.", year: "accepted",
      title: "Strategie di verbalizzazione a confronto: un’analisi <i>corpus-based</i> su sinonimia e sostituibilità tra verbi sintetici e analitici nell’italiano contemporaneo.",
      venue: "In <i>Atti del Convegno PRIN 2020 “Nuove proposte e nuove sfide per la semplificazione e l’accessibilità”</i>. Pacini Editore." },


    { authors: "Masini, F. & Pisciotta, F.", year: "accepted",
      title: "Famil(iarit)y matters: towards a productivity profiling of evaluative constructions in Italian.",
      venue: "In Peter Lauwers, Quentin Feltgen, Robert J. Hartsuiker & Mihaela Ilioaia (eds.), <i>Unraveling Linguistic Productivity: Insights into usage, processing and variability</i>. Berlin/Boston: Mouton de Gruyter." },

    { authors: "Pisciotta, F.", year: "2025",
      title: "Ai confini tra evidenzialità e miratività: usi d’apparenza dei verbi sintagmatici di movimento con <i>fuori</i>.",
      venue: "In Massimo Cerruti, Cristina Onesti, Riccardo Regis & Davide Ricca (eds.), <i>Continuo e discreto nelle scienze del linguaggio. Atti del LVI Congresso internazionale della Società di Linguistica Italiana, 14–16 settembre 2023, Torino</i>, 355–382. Milano: Officinaventuno.",
      doi: "10.17469/O2108SLI000016", oa: true, pdf: "papers/Pisciotta_2025a.pdf" },

    { authors: "Pisciotta, F. & Masini, F.", year: "2025",
      title: "A paradigm of psych-predicates: unraveling the constructional competition between light verbs constructions and derived verbs in Italian.",
      venue: "In Anna Riccio & Jens Fleischhauer (eds.), <i>Light verbs: synchronic and diachronic studies</i>, 123–176. Berlin/Boston: Düsseldorf University Press.",
      doi: "10.1515/9783111388878-006", oa: true, pdf: "papers/Pisciotta_Masini_2025.pdf" },

    { authors: "Pisciotta, F.", year: "2023",
      title: "The alternation between “raising” and impersonal constructions with <i>sembrare</i>: a usage-based approach.",
      venue: "In Cristiana Cervini & Gloria Gagliardi (eds.), <i>CLUB Working Papers in Linguistics. Volume 7</i>, 95–122. Bologna: CLUB – Circolo Linguistico dell’Università di Bologna.",
      doi: "10.6092/unibo/amsacta/7465", oa: true, pdf: "papers/Pisciotta_2023.pdf" }
  ],

  "Conference proceedings": [
    { authors: "Pisciotta, F., Troncone, L., Alfano, I., Buoniconto, A., Di Paola, G., Pisegna, G., Sammarco, C., Sansò, A. & Voghera, M.", year: "accepted",
      title: "Segnali discorsivi e tipi di testo: uno studio <i>corpus-based</i> a partire da COSÌ.",
      venue: "In <i>L’interazione comunicativa: relazioni, pratiche, prospettive. Atti del XXVI Congresso Internazionale AItLA</i>. Milano: Officinaventuno." },

    { authors: "Troncone, L. & Pisciotta, F.", year: "2026",
      title: "Superlative events: intensifying verbs in Italian through the elative suffix -<i>issimo</i>.",
      venue: "In <i>Proceedings of the 14th Mediterranean Morphology Meeting</i>.",
      note: "Non peer-reviewed" },

    { authors: "Pisciotta, F., Pannitto, L., Busso, L., Bernasconi, B. & Masini, F.", year: "2025",
      title: "Constraining constructions with WordNet: pros and cons for the semantic annotation of fillers in the Italian Constructicon.",
      venue: "In Chiara Zanchi, Luca Brigada Villa, Erica Biagetti, Alexandre Rademaker, Francis Bond & German Rigau (eds.), <i>Proceedings of the 13th Global Wordnet Conference</i>, 77–84. Pavia, Italy: Global Wordnet Association.",
      doi: "10.18653/v1/2025.gwc-1.9", oa: true, pdf: "papers/Pisciotta_etal_2025.pdf" }
  ]
};


const PRESENTATIONS = {

  "Oral presentations": [
    { authors: "Masini, F., Pannitto, L., Massidda, F., Pisciotta, F., Chierchiello, E., Bosco, C. & Guillaume, B.", year: "2026",
      title: "From Constructions to Constructs, and Back Again: Linking Constructional Representation and Corpus Data in the Italian Constructicon Architecture.",
      event: "Workshop <i>Constructicography in Practice: Constructions, Challenges, and Opportunities</i>, co-located with EURALEX 2026", date: "29 September 2026", place: "Austrian Academy of Sciences, Vienna, Austria" },

    { authors: "Troncone, L., Pisciotta, F., Alfano, I., Buoniconto, A., Di Paola, G., Pisegna, G., Sammarco, C., Sansò, A. & Voghera, M.", year: "2026",
      title: "L’annotazione del dato come pratica interpretativa: il caso dei segnali discorsivi.",
      event: "<i>LIX Congresso internazionale della Società di Linguistica Italiana</i>", date: "10–12 September 2026", place: "Università di Bologna, Bologna, Italy" },

    { authors: "Pisciotta, F.", year: "2026",
      title: "Horizontal generalizations: on the paradigmatic organization of analytic predicates in Italian.",
      event: "<i>11th International Conference of the German Cognitive Linguistics Association</i>", date: "31 August – 2 September 2026", place: "Universität Bielefeld, Bielefeld, Germany" },

    { authors: "Troncone, L. & Pisciotta, F.", year: "2026",
      title: "Atypical morphology in Italian in online contexts: the case of denominal conversion in prototypicality expressions.",
      event: "<i>22nd International Morphology Meeting (IMM 2026)</i>", date: "18–21 June 2026", place: "ELTE Research Centre for Linguistics, Budapest, Hungary" },

    { authors: "Pisciotta, F., Troncone, L., Di Paola, G., Voghera, M., Sansò, A., Buoniconto, A., Sammarco, C., Esposito, P., Alfano, I. & Pisegna, G.", year: "2026",
      title: "Coppie funzionalmente simili di segnali discorsivi italiani e distribuzione sociolinguistica: uno studio quantitativo <i>corpus-based</i>.",
      event: "<i>9th International Conference on Discourse Markers in Romance Languages (DISROM 9)</i>", date: "10–12 June 2026", place: "Universidad de Oviedo, Oviedo, Spain" },

    { authors: "Pisciotta, F. & Troncone, L.", year: "2026",
      title: "Competizione nel dominio dei segnali discorsivi? Il caso di <i>mi sembra</i>, <i>mi pare</i>, <i>mi sa</i>.",
      event: "<i>9th International Conference on Discourse Markers in Romance Languages (DISROM 9)</i>", date: "10–12 June 2026", place: "Universidad de Oviedo, Oviedo, Spain" },

    { authors: "Voghera, M., Sansò, A., Alfano, I., Buoniconto, A., Cataldo, V., Di Paola, G., Esposito, P., Pisciotta, F., Sammarco, C. & Troncone, L.", year: "2025",
      title: "COSì: an online repertoire of Italian discourse markers.",
      event: "Workshop <i>Talking data – Methodological and theoretical challenges raised by spoken interaction data</i>", date: "8–10 October 2025", place: "Università di Bologna, Bologna, Italy" },

    { authors: "Troncone, L. & Pisciotta, F.", year: "2025",
      title: "Percorsi di grammaticalizzazione e di pragmaticalizzazione: una microdiacronia di <i>mi sa</i>.",
      event: "<i>LVIII Congresso internazionale della Società di Linguistica Italiana</i>", date: "11–13 September 2025", place: "Università dell’Aquila, L’Aquila, Italy" },

    { authors: "Masini, F. & Pisciotta, F.", year: "2025",
      title: "Augmenting mirativity? Pseudo-Coordinations with (TURN) OUT Particle Verbs in Italian.",
      event: "<i>58th Annual Meeting of the Societas Linguistica Europaea</i>", date: "26–29 August 2025", place: "Université Bordeaux Montaigne, Bordeaux, France" },

    { authors: "Pisciotta, F.", year: "2025",
      title: "Modelling the paradigm of partiality/totality adjectival compounds in Italian.",
      event: "<i>58th Annual Meeting of the Societas Linguistica Europaea</i>", date: "26–29 August 2025", place: "Université Bordeaux Montaigne, Bordeaux, France" },

    { authors: "Iacobini, C. & Pisciotta, F.", year: "2025",
      title: "Verbi analitici e verbi sintetici: alternative e preferenze.",
      event: "Conference <i>Nuove proposte e nuove sfide per la semplificazione e l’accessibilità</i>", date: "29–31 May 2025", place: "Università Roma Tre, Rome, Italy" },

    { authors: "Pisciotta, F., Pannitto, L., Busso, L., Masini, F. & Bernasconi, B.", year: "2025",
      title: "Constraining constructions with WordNet: pros and cons for the semantic annotation of fillers in the Italian Constructicon.",
      event: "<i>Global WordNet Conference 2025</i>", date: "27–31 January 2025", place: "Università di Pavia, Pavia, Italy" },

    { authors: "Pisciotta, F.", year: "2024",
      title: "Corretto solo in parte? Variabilità dell’accordo verbale con soggetti partitivi in italiano.",
      event: "PhD Conference <i>«Errata corrige»? L’errore in filologia, letteratura e linguistica</i>", date: "2–3 October 2024", place: "Università di Bologna, Bologna, Italy" },

    { authors: "Pisciotta, F.", year: "2024",
      title: "Dalla quantità alla qualità: usi valutativi delle costruzioni di “metà quantità” in italiano.",
      event: "<i>LVII Congresso internazionale della Società di Linguistica Italiana</i>", date: "19–21 September 2024", place: "Università di Catania, Catania, Italy" },

    { authors: "Masini, F., Bernasconi, B., Borghetti, C., Busso, L., De Rosa, M. P., Iacobini, C., Micheli, M. S., Pannitto, L., Pisciotta, F. & Tamburini, F.", year: "2024",
      title: "Towards an Italian Constructicon.",
      event: "<i>13th International Conference on Construction Grammar</i>", date: "26–28 August 2024", place: "University of Gothenburg, Gothenburg, Sweden" },

    { authors: "Masini, F. & Pisciotta, F.", year: "2024",
      title: "The productivity of morphological and syntactic evaluative constructions in Italian: exploring networks and daughters.",
      event: "Conference <i>Unraveling Linguistic Productivity: Insights into usage, processing and variability</i>", date: "21–23 May 2024", place: "Ghent University, Ghent, Belgium",
      links: [["Slides", "abstracts/unlinprod_2024.pdf"]] },

    { authors: "Pisciotta, F.", year: "2024",
      title: "Linking across the syntax-lexicon <i>continuum</i>: horizontal links between denominal psych-verbs and light verbs constructions in Italian.",
      event: "Workshop <i>Challenging Construction Grammar: New insights from morphology</i>", date: "8–12 April 2024", place: "Monte Verità, Ascona, Switzerland",
      links: [["Slides", "abstracts/cCxG_2024.pdf"]] },

    { authors: "Pisciotta, F.", year: "2023",
      title: "Strategie evidenziali e/o mirative? Il caso dei verbi sintagmatici di movimento con la particella <i>fuori</i>.",
      event: "<i>LVI Congresso internazionale della Società di Linguistica Italiana</i>", date: "14–16 September 2023", place: "Università di Torino, Torino, Italy",
      links: [["Abstract", "abstracts/sli2023.pdf"], ["Slides", "abstracts/sli2023_2.pdf"]] },

    { authors: "Masini, F., Busso, L., De Rosa, M. P., Iacobini, C., Micheli, M. S. & Pisciotta, F.", year: "2023",
      title: "Verso un <i>Constructicon</i> per l’italiano: aspetti teorici e sfide computazionali.",
      event: "<i>LVI Congresso internazionale della Società di Linguistica Italiana</i>", date: "14–16 September 2023", place: "Università di Torino, Torino, Italy",
      links: [["Abstract", "abstracts/sli2023_ws3.pdf"]] },

    { authors: "Pisciotta, F.", year: "2023",
      title: "Distribution and function(s) of parenthetical <i>mi sembra</i>/<i>mi pare</i> in spoken Italian.",
      event: "<i>18th International Pragmatics Conference</i>", date: "9–14 July 2023", place: "Université Libre de Bruxelles, Brussels, Belgium",
      links: [["Abstract", "abstracts/ipra2023.pdf"], ["Slides", "abstracts/ipra2023_2.pdf"]] },

    { authors: "Pisciotta, F.", year: "2022",
      title: "Beyond the written/spoken distinction: dialogicity, plannability, and the constructions with <i>sembrare</i> ‘seem’ in Italian.",
      event: "Workshop <i>Constructions et Contexte(s) 2022</i>", date: "9 November 2022", place: "Université Paris 8, Saint-Denis, France",
      links: [["Abstract", "abstracts/c&c2022.pdf"]] },

    { authors: "Pisciotta, F.", year: "2022",
      title: "Memory, between evidentiality and epistemic uncertainty: the case of Italian <i>sembrare</i> ‘seem’.",
      event: "Workshop <i>Evidential Strategies in Romance Languages 2022</i>", date: "26–27 October 2022", place: "Universidad de Alcalá, Alcalá de Henares, Spain",
      links: [["Abstract", "abstracts/evistrom2022.pdf"], ["Slides", "abstracts/evistrom2022_2.pdf"]] },

    { authors: "Pisciotta, F.", year: "2022",
      title: "Not all subjects are raised equally: the alternation between the constructions with <i>sembrare</i> ‘seem’ in written and spoken Italian.",
      event: "<i>Symposium on Corpus Approaches to Lexicogrammar 2022</i>", date: "8–9 July 2022", place: "Edge Hill University, Ormskirk, UK (remote)",
      links: [["Abstract", "abstracts/lxgr2022.pdf"]] },

    { authors: "Pisciotta, F.", year: "2022",
      title: "Le costruzioni impersonali e a sollevamento con <i>sembrare</i> in italiano scritto e parlato: uno studio costruzionista e <i>usage-based</i>.",
      event: "<i>CLUB Day “Una Tesi in Linguistica”</i>", date: "14 June 2022", place: "Università di Bologna, Bologna, Italy" }
  ],

  "Posters": [
    { authors: "Voghera, M., Sansò, A., Alfano, I., Buoniconto, A., Di Paola, G., Esposito, P., Pisciotta, F., Sammarco, C., Troncone, L. & Pisegna, G.", year: "2026",
      title: "Segnali discorsivi e tipi di interazione: uno studio <i>corpus-based</i> a partire da COSÌ (Catalogo Online dei Segnali discorsivi dell’Italiano).",
      event: "<i>XXVI Congresso internazionale dell’Associazione Italiana di Linguistica Applicata (AItLA)</i>", date: "12–13 February 2026", place: "Università di Bologna, Forlì, Italy" },

    { authors: "Troncone, L. & Pisciotta, F.", year: "2025",
      title: "Superlative events: intensifying verbs in Italian through the elative suffix -<i>issimo</i>.",
      event: "<i>14th Mediterranean Morphology Meeting</i>", date: "12–14 June 2025", place: "Sveučilište u Zadru, Zadar, Croatia" },

    { authors: "Pannitto, L., Bernasconi, B., Busso, L., Pisciotta, F., Rambelli, G. & Masini, F.", year: "2025",
      title: "Annotating Constructions with UD: the experience of the Italian Constructicon.",
      event: "<i>UniDive 3rd general meeting</i>", date: "29–30 January 2025", place: "Budapest, Hungary",
      links: [["Abstract", "https://arxiv.org/pdf/2411.07623"]] },

    { authors: "Troncone, L., Pisciotta, F. & De Rosa, M. P.", year: "2024",
      title: "<i>L’italiano non sta italianando come dovrebbe</i>: usi creativi della conversione per l’espressione della prototipicità nelle varietà online di italiano.",
      event: "<i>LVII Congresso internazionale della Società di Linguistica Italiana</i>", date: "19–21 September 2024", place: "Università di Catania, Catania, Italy",
      links: [["Poster", "abstracts/sli2024.pdf"]] },

    { authors: "Pisciotta, F.", year: "2024",
      title: "Evaluative (half-)prefixes in Italian: the expression of approximation through morphemes of half quantity.",
      event: "Workshop <i>Unlocking evaluative morphology: Conceptual and methodological challenges</i>", date: "14–15 March 2024", place: "Humboldt-Universität zu Berlin, Berlin, Germany",
      links: [["Poster", "abstracts/evalmo2024.pdf"]] },

    { authors: "Cirillo, N., De Rosa, M. P., Maisto, A. & Pisciotta, F.", year: "2023",
      title: "A distributional semantics approach to competition in deadjectival verb formation in Italian.",
      event: "<i>XIX Encuentro de Morfólogos. Adjetivos y su morfología</i>", date: "5–6 October 2023", place: "Universidad Complutense de Madrid, Madrid, Spain",
      links: [["Poster", "abstracts/enmo2023.pdf"]] },

    { authors: "Gagliardi, G., Usardi, N., Beccaria, F., Cristiano, A., Pisciotta, F., Galletti, F., Gregori, L. & Corsi, G.", year: "2022",
      title: "DILLo – Database Italiano del Lessico per Logopedisti. Uno strumento online per la riabilitazione del linguaggio.",
      event: "<i>Giornate CLASTA – XII edizione</i>", date: "13–14 May 2022", place: "Università degli Studi di Firenze, Florence, Italy",
      links: [["Poster", "abstracts/dillo2022.pdf"]] }
  ]
};
