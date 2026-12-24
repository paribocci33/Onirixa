import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";

const title = "La fede oltre il muro";
const subtitle = "Permessi, checkpoint e cancelli stradali: nella testimonianza di una famiglia di Betlemme, la libertà di movimento diventa una condizione essenziale per lavorare, studiare e professare la propria fede.";

export const Route = createFileRoute("/articolo/la-fede-oltre-il-muro")({
  head: () => ({ meta: [
    { title: title + " — ONIRIXA" },
    { name: "description", content: subtitle },
    { property: "og:title", content: title },
    { property: "og:description", content: subtitle },
    { property: "og:type", content: "article" },
    { property: "og:url", content: "https://www.onirixa.it/articolo/la-fede-oltre-il-muro" },
    { property: "article:published_time", content: "2026-12-24" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ArticoloFedeOltreIlMuro,
});

const paragraphGroups: { heading?: string; paragraphs: string[] }[] = [
  {
    "paragraphs": [
      "Pochi chilometri separano Betlemme da Gerusalemme. Nella nostra intervista, la famiglia usa questa breve distanza per spiegare uno dei paradossi della vita in Cisgiordania: poter vedere sulla carta geografica il luogo che si desidera raggiungere, senza sapere se sarà possibile arrivarci.",
      "Durante la Pasqua, ricordano gli intervistati, anche un viaggio per partecipare a una celebrazione religiosa può dipendere dal rilascio di un permesso e dall’apertura dei checkpoint. A loro dire, ottenere l’autorizzazione non significa necessariamente poter circolare liberamente: il documento può consentire di raggiungere la chiesa, ma non garantire la possibilità di spostarsi altrove. Vi sono poi le attese, i costi e l’incertezza del ritorno. Uno degli interlocutori definisce disumano il trattamento ricevuto, descrivendo la propria esperienza dei controlli.",
      "È un aspetto raramente percepibile osservando le immagini delle festività religiose. Il diritto di entrare in un luogo di culto si intreccia con questioni più ampie: la libertà di movimento, il tempo necessario per attraversare un territorio e la possibilità di organizzare autonomamente la propria giornata."
    ]
  },
  {
    "heading": "Quando la città si fermò",
    "paragraphs": [
      "Per comprendere il racconto occorre andare indietro nel tempo. La guerra del giugno 1967 portò sotto il controllo israeliano la Cisgiordania, Gerusalemme Est e la Striscia di Gaza. Nel 1987 iniziò la Prima Intifada; nel 1993 gli accordi di Oslo inaugurarono una fase negoziale che avrebbe dovuto condurre a una soluzione delle questioni ancora aperte. L’intesa del 1995 introdusse una ripartizione amministrativa della Cisgiordania, tuttora determinante per la gestione del territorio. La Seconda Intifada, iniziata nel 2000, segnò una nuova stagione di violenza e restrizioni. Sono passaggi ricostruiti nella cronologia delle Nazioni Unite.",
      "La famiglia colloca la propria memoria proprio lungo questa successione di eventi. Quando la madre paragona la libertà di movimento di un tempo con quella attuale, si riferisce a cambiamenti vissuti nella propria esistenza, non soltanto alla fase seguita agli attacchi del 7 ottobre 2023 e alla guerra che ne è scaturita. Il muro e il sistema dei permessi hanno modificato il rapporto con Gerusalemme e con le città circostanti molto prima degli anni più recenti.",
      "La memoria familiare torna agli anni della Seconda Intifada. Gli intervistati ricordano periodi di coprifuoco, lunghi intervalli senza poter frequentare la scuola (fino a due mesi, secondo il loro ricordo) e la sospensione dei servizi urbani. L’immondizia si accumulava, raccontano: non si trattava soltanto della paura generata dagli scontri, ma di un’interruzione della vita ordinaria.",
      "Un episodio ricorrente è l’assedio della Basilica della Natività, concluso nel maggio 2002. La situazione contribuì a paralizzare Betlemme per settimane. La famiglia, ricordando quel periodo, insiste sul valore che attribuisce alla protezione dei luoghi sacri e sul trauma di vedere la propria città trasformata in uno spazio di conflitto.",
      "Quel ricordo aiuta a capire perché gli intervistati descrivano l’insicurezza come qualcosa che va oltre gli eventi militari: quando non è possibile andare a scuola, attendere una visita medica o svolgere il proprio lavoro, anche la normalità diventa fragile."
    ]
  },
  {
    "heading": "Una mobilità sotto controllo",
    "paragraphs": [
      "La rete delle restrizioni è documentata dall’OCHA, l’ufficio umanitario delle Nazioni Unite: il rapporto pubblicato nell’aprile 2026 registra 925 ostacoli alla circolazione in Cisgiordania, compresa Gerusalemme Est, sulla base di rilevazioni effettuate nel dicembre 2025. Tra essi figurano cancelli stradali, checkpoint permanenti e intermittenti, sbarramenti e terrapieni. Nel solo 2025 l’agenzia ha documentato l’installazione di oltre 120 nuovi cancelli.",
      "Le autorità israeliane motivano le misure di sicurezza con la necessità di prevenire attentati e proteggere la popolazione. Il punto di vista della famiglia mette invece in primo piano gli effetti che queste misure producono sui residenti palestinesi. Nella loro esperienza, una strada aperta alla partenza può non esserlo al ritorno: uno degli intervistati paragona questa condizione alla vita in un grande carcere.",
      "Durante l’intervista emerge un secondo problema, quello dell’accesso alla terra. Gli interlocutori riferiscono anche di una vicenda relativa a un terreno familiare, raccontata insieme alle loro preoccupazioni per l’espansione degli insediamenti, le minacce e le aggressioni contro chi lavora nei campi. Non disponiamo degli atti catastali o amministrativi necessari per verificare il caso specifico; la vicenda resta una testimonianza familiare, che merita un riscontro e la possibilità di replica.",
      "Il fenomeno più ampio è però documentato. Un’analisi OCHA sulla frammentazione di Betlemme, basata su una ricostruzione del 2009, indicava che soltanto il 13% del governatorato era allora disponibile all’uso palestinese, spesso in porzioni separate. Il restante territorio era interessato, tra l’altro, da differenti regimi di controllo, riserve, zone militari e insediamenti. Non significa che l’87% fosse interamente edificato o confiscato dai coloni, né il dato va presentato come rilevazione del 2026. Aiuta però a spiegare quanto la disponibilità di suolo rappresenti una questione strutturale.",
      "Nel rapporto al Consiglio di Sicurezza del 24 giugno 2026 il Segretario generale delle Nazioni Unite ha inoltre documentato il proseguimento delle attività di insediamento e richiamato la risoluzione 2334 del 2016, secondo la quale gli insediamenti nel territorio occupato dal 1967 non hanno validità giuridica. Nella relazione umanitaria OCHA del 17 dicembre 2026 sono stati registrati 483 episodi di violenza di coloni legati alla raccolta delle olive, con danni a beni o persone, tra il 1° settembre e il 14 dicembre in Cisgiordania. È un quadro territoriale, non la prova della singola vicenda narrata.",
      "Il problema si estende anche ai viaggi all’estero. Con un passaporto palestinese, spiegano, prima di prendere un volo da Amman occorre affrontare il passaggio attraverso il confine con la Giordania. Dalla Cisgiordania, il percorso ricordato dalla famiglia comprende diversi controlli e trasferimenti tra mezzi autorizzati; l’attraversamento può richiedere gran parte della giornata. Le procedure effettive variano a seconda dei documenti, del periodo e delle condizioni di accesso, ma l’elemento che emerge dalla testimonianza è l’impossibilità di dare per scontati tempi e modalità del viaggio.",
      "Per i cristiani palestinesi questa condizione assume anche una dimensione religiosa, senza essere esclusivamente religiosa: sono membri della stessa società e condividono molte delle limitazioni affrontate da altri palestinesi. La possibilità di partecipare liberamente alle festività è uno dei modi più tangibili per misurare la distanza tra una libertà riconosciuta in astratto e quella sperimentata nella vita di ogni giorno."
    ]
  }
];

const sources = [
  {
    "label": "Nazioni Unite — Cronologia della questione palestinese",
    "url": "https://www.un.org/unispal/en/timeline"
  },
  {
    "label": "Archivio del governo statunitense — Conclusione dell’assedio della Basilica della Natività, maggio 2002",
    "url": "https://www.govinfo.gov/content/pkg/WCPD-2002-05-13/html/WCPD-2002-05-13-Pg800.htm"
  },
  {
    "label": "OCHA — Movement and access in the West Bank, aprile 2026",
    "url": "https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026"
  },
  {
    "label": "OCHA — Frammentazione territoriale ed espansione degli insediamenti nel governatorato di Betlemme",
    "url": "https://www.ochaopt.org/content/concerns-over-settlement-expansion-bethlehem-governorate"
  },
  {
    "label": "Nazioni Unite — Rapporto del Segretario generale al Consiglio di Sicurezza, 24 giugno 2026",
    "url": "https://www.un.org/unispal/en/document/sg-report-24jun26"
  },
  {
    "label": "OCHA — Rapporto sulla situazione umanitaria, 17 dicembre 2026",
    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026"
  }
];

function ArticoloFedeOltreIlMuro() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground"><Link to="/" className="transition-colors hover:text-foreground">← Homepage</Link></div>
        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-display text-2xl font-bold sm:text-3xl">Le voci di Betlemme</p>
            <p className="mt-4 font-sans text-[11px] uppercase tracking-wide text-muted-foreground">Speciale Natale 2026 — Parte 2 <span className="mx-2">·</span><time dateTime="2026-12-24">24 dicembre 2026</time><span className="mx-2">·</span>6 min di lettura</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">{title}</h1>
            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">{subtitle}</p>
            <p className="mt-6 font-sans text-xs text-muted-foreground">Di Filippo Bocciolesi</p>
          </header>
          <div className="mx-auto mt-12 max-w-2xl space-y-6 font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map(group => (<section key={group.heading ?? "intro"} className="flow-root space-y-6">{group.heading && <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">{group.heading}</h2>}{group.paragraphs.map((p, index) => <p key={index}>{p}</p>)}</section>))}
          </div>
          <section className="mx-auto mt-12 max-w-2xl border-t border-border pt-5 font-sans text-xs text-muted-foreground"><h2 className="font-medium uppercase tracking-wide">Fonti</h2><ul className="mt-3 space-y-2">{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{source.label}</a></li>)}</ul></section>
          <div className="mt-14 border-t border-foreground pt-5 font-sans text-xs text-muted-foreground"><p className="uppercase tracking-wide">Le voci di Betlemme · Speciale Natale 2026</p><p className="mt-4"><Link to="/articolo/essere-cristiani-a-betlemme" className="underline underline-offset-4 hover:text-foreground">← Parte 1: Essere cristiani a Betlemme</Link></p><p className="mt-3"><Link to="/" className="transition-colors hover:text-foreground">Torna alla homepage →</Link></p></div>
        </article>
      </main>
      <EditorialFooter />
    </div>
  );
}
