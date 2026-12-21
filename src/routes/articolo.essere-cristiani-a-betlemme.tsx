import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";

const title = "Essere cristiani a Betlemme";
const subtitle = "Dalla casa di famiglia a Beit Sahour alle cornamuse della vigilia: i ricordi di una famiglia palestinese svelano una città che per il mondo è un simbolo e per chi vi abita è casa.";

export const Route = createFileRoute("/articolo/essere-cristiani-a-betlemme")({
  head: () => ({ meta: [
    { title: title + " — ONIRIXA" },
    { name: "description", content: subtitle },
    { property: "og:title", content: title },
    { property: "og:description", content: subtitle },
    { property: "og:type", content: "article" },
    { property: "og:url", content: "https://www.onirixa.it/articolo/essere-cristiani-a-betlemme" },
    { property: "article:published_time", content: "2026-12-21" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ArticoloBetlemme,
});

const paragraphGroups: { heading?: string; paragraphs: string[] }[] = [
  {
    "paragraphs": [
      "A Betlemme, il Natale ha il suono delle cornamuse. Uno degli interlocutori della nostra intervista ricorda di aver fatto parte degli scout, di aver suonato durante le celebrazioni e di aver percorso le vie della città vecchia insieme agli altri gruppi musicali. C’erano anche i sassofoni, racconta. La festa cominciava il giorno prima di Natale, quando la comunità si preparava ad accogliere le autorità religiose e ad accompagnarle fino alla Basilica della Natività.",
      "Il ricordo è quello di una festa vissuta da protagonisti. Per un visitatore, le strade di Betlemme costituiscono lo scenario di un pellegrinaggio; per i ragazzi della città, sono il luogo in cui si cresce, si stringono amicizie e si impara a partecipare alla vita della propria comunità. La differenza aiuta a capire il significato della testimonianza che una famiglia cristiana palestinese, impegnata oggi anche in Italia, ha voluto condividere con noi.",
      "Quando chiediamo da dove provengano, la risposta attraversa le generazioni. Betlemme è la città dei genitori, dei nonni e delle generazioni precedenti. La madre è originaria di Beit Sahour, a poca distanza, dove la tradizione cristiana colloca l’annuncio della nascita di Gesù ai pastori. La famiglia ricorda la casa presso il Campo dei Pastori e il trasferimento della donna a Betlemme dopo il matrimonio. Quella geografia religiosa, per loro, coincide con la geografia degli affetti.",
      "Una particolarità della testimonianza è il modo in cui l’appartenenza palestinese e quella cristiana si sovrappongono senza annullarsi. Quando la famiglia insiste sul legame con la casa di Beit Sahour, non sta semplicemente descrivendo un luogo in cui ha vissuto: sta indicando la continuità tra la propria genealogia e una comunità che esiste da molto prima delle frontiere contemporanee. La questione della presenza cristiana appartiene dunque alla storia della Palestina nel suo complesso.",
      "Si tratta inoltre di una presenza plurale. Nel racconto della madre emerge Beit Sahour, ricordata anche per la comunità greco-ortodossa. Gli intervistati descrivono il Natale come una festa che coinvolge molteplici tradizioni, ciascuna con le proprie autorità religiose e liturgie. La partecipazione degli scout, invece, attraversa lo spazio pubblico: gli strumenti, le processioni e i gruppi giovanili diventano il segno visibile del legame tra le chiese e la città. La festa è anche un’esperienza di appartenenza civile."
    ]
  },
  {
    "heading": "La Strada della Stella",
    "paragraphs": [
      "Il cuore delle celebrazioni raccontate dagli intervistati è la Strada della Stella. Secondo la tradizione, Maria e Giuseppe passarono di qui; è lungo questo itinerario che la città accoglie il patriarca latino il 24 dicembre. La famiglia ricorda il percorso degli scout, le persone in attesa, il corteo che raggiunge la Basilica e la partecipazione delle diverse comunità cristiane alle proprie celebrazioni.",
      "La Basilica della Natività e l’antico percorso di pellegrinaggio sono iscritti nella Lista del patrimonio mondiale dell’UNESCO. L’attuale edificio religioso risale in larga parte al VI secolo e sorge sul luogo identificato dalla tradizione cristiana come quello della nascita di Gesù. Il complesso è condiviso da comunità ecclesiali differenti, tra cui quella greco-ortodossa, quella armena e la Custodia di Terra Santa. La dimensione plurale del cristianesimo locale è dunque inscritta anche nella storia dei suoi luoghi sacri.",
      "Nel racconto familiare questo patrimonio non è soltanto architettura. È la possibilità di riconoscersi in un luogo, di portare avanti una tradizione ricevuta dai genitori e di farla conoscere alle generazioni successive. Il Natale, spiega uno degli intervistati, rappresenta per la comunità una speranza particolare."
    ]
  },
  {
    "heading": "Una festa che cerca di ritrovare la normalità",
    "paragraphs": [
      "Le celebrazioni, tuttavia, sono cambiate insieme alla città. La madre confronta l’epoca della propria giovinezza con un presente in cui avverte minori libertà e maggiori ostacoli agli spostamenti. I familiari ricordano gli anni in cui i pellegrini raggiungevano la città per la messa e le strade si riempivano di visitatori. Nell’intervista raccontano invece l’assenza di molti turisti e i tentativi di riaccendere le luci e organizzare eventi per restituire alla popolazione almeno una parte della normalità.",
      "Il contrasto emerge anche dalla cronaca delle ultime festività. Nel dicembre 2024 la processione del patriarca latino si svolse senza l’accompagnamento musicale degli scout, in solidarietà con la popolazione di Gaza. Nel 2025 il Patriarcato latino ha documentato il ritorno di manifestazioni pubbliche della festa, con oltre venti gruppi scout.",
      "Questa attesa ha già trovato un segno concreto nel Natale 2026. A Piazza della Mangiatoia, il 5 dicembre, residenti e visitatori hanno partecipato alla riaccensione dell’albero. Vatican News dell’11 dicembre racconta di canti natalizi e della benedizione impartita dalle autorità religiose presenti: è il secondo anno consecutivo di ritorno delle luminarie, dopo le sospensioni del 2023 e del 2024. Al momento in cui scriviamo, il programma del Patriarcato latino prevede per il 24 dicembre l’ingresso solenne a Betlemme.",
      "È una notizia che restituisce attualità ai ricordi dell’ex scout. Non sappiamo se la festa di quest’anno riprodurrà quella della sua infanzia; la famiglia stessa insiste sulle difficoltà che la città deve ancora affrontare. Ma proprio per questo, tornare a riunirsi nella piazza davanti alla Natività ha un significato che va oltre il calendario liturgico. Un luogo abitato non è un monumento da conservare immobile: ha bisogno di giovani, lavoro, relazioni e della possibilità di ritrovarsi.",
      "La ripresa di una celebrazione non equivale alla soluzione delle difficoltà che la città affronta. Ma offre un’indicazione di ciò che gli intervistati intendono quando parlano della necessità di tornare a una vita normale: non soltanto l’arrivo dei pellegrini, bensì la possibilità di festeggiare senza che ogni momento della quotidianità sia determinato dal conflitto.",
      "Per la famiglia, il simbolo del Natale ha dunque una consistenza molto concreta: le strade dell’infanzia, la casa originaria, i suoni della vigilia. Guardare Betlemme attraverso questi ricordi significa riconoscervi una comunità vivente, che desidera trasmettere il proprio patrimonio senza essere costretta a custodirlo soltanto da lontano."
    ]
  }
];

const sources = [
  {
    "label": "UNESCO — Luogo di nascita di Gesù: chiesa della Natività e percorso di pellegrinaggio",
    "url": "https://whc.unesco.org/en/list/1433/"
  },
  {
    "label": "Patriarcato latino di Gerusalemme — Natale 2024 a Betlemme",
    "url": "https://www.lpj.org/index.php/en/news/christmas-2024-christs-birth-brings-hope-to-bethlehem"
  },
  {
    "label": "Patriarcato latino di Gerusalemme — Celebrazioni natalizie del 2025",
    "url": "https://www.lpj.org/en/news/cardinal-pizzaballa-leads-solemn-entry-and-christmas-celebrations-in"
  },
  {
    "label": "Vatican News — L'accensione dell'albero e la speranza in Terra Santa, dicembre 2026",
    "url": "https://www.vaticannews.va/en/church/news/2026-12/news-from-the-orient-christmas-tree-lightning-holy-land-hope.html"
  },
  {
    "label": "Patriarcato latino di Gerusalemme — Ingresso solenne a Betlemme per la vigilia di Natale",
    "url": "https://www.lpj.org/it/events/solemn-entrance-to-bethlehem-for-christmas-eve"
  }
];

function ArticoloBetlemme() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground"><Link to="/" className="transition-colors hover:text-foreground">← Homepage</Link></div>
        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-display text-2xl font-bold sm:text-3xl">Le voci di Betlemme</p>
            <p className="mt-4 font-sans text-[11px] uppercase tracking-wide text-muted-foreground">Speciale Natale 2026 — Parte 1 <span className="mx-2">·</span><time dateTime="2026-12-21">21 dicembre 2026</time><span className="mx-2">·</span>5 min di lettura</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">{title}</h1>
            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">{subtitle}</p>
            <p className="mt-6 font-sans text-xs text-muted-foreground">Di Filippo Bocciolesi</p>
          </header>
          <div className="mx-auto mt-12 max-w-2xl space-y-6 font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map(group => (<section key={group.heading ?? "intro"} className="flow-root space-y-6">{group.heading && <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">{group.heading}</h2>}{group.paragraphs.map((p, index) => <p key={index}>{p}</p>)}</section>))}
          </div>
          <section className="mx-auto mt-12 max-w-2xl border-t border-border pt-5 font-sans text-xs text-muted-foreground"><h2 className="font-medium uppercase tracking-wide">Fonti</h2><ul className="mt-3 space-y-2">{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{source.label}</a></li>)}</ul></section>
          <div className="mt-14 flex items-center justify-between border-t border-foreground pt-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground"><span>Le voci di Betlemme · Speciale Natale 2026</span><Link to="/" className="transition-colors hover:text-foreground">Torna alla homepage →</Link></div>
        </article>
      </main>
      <EditorialFooter />
    </div>
  );
}
