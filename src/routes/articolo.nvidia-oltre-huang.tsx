
import { createFileRoute, Link } from "@tanstack/react-router";
import cover from "@/assets/onirixa/nvidia-huang.jpg";
import {
  EditorialFooter,
  EditorialHeader,
} from "@/components/onirixa/editorial-chrome";

const title =
  "Nvidia, il ritorno di Jensen Huang e il potere dell'intelligenza artificiale";

const subtitle =
  "Il fondatore torna alla guida del colosso americano dei semiconduttori dopo una breve assenza. Intanto, i risultati record raccontano quanto l'intera industria dell'intelligenza artificiale dipenda da una sola azienda.";

export const Route = createFileRoute("/articolo/nvidia-oltre-huang")({
  head: () => ({
    meta: [
      {
        title: `${title} — ONIRIXA`,
      },
      {
        name: "description",
        content: subtitle,
      },
      {
        property: "og:title",
        content: title,
      },
      {
        property: "og:description",
        content: subtitle,
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        property: "og:image",
        content: new URL(cover, "https://www.onirixa.it").href,
      },
      {
        property: "og:url",
        content:
          "https://www.onirixa.it/articolo/nvidia-oltre-huang",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        property: "article:published_time",
        content: "2026-11-24",
      },
      {
        name: "author",
        content: "Andrea Turinghi",
      },
    ],
  }),
  component: ArticoloNvidia,
});

const paragraphGroups: {
  heading?: string;
  paragraphs: string[];
}[] = [
  {
    paragraphs: [
      "Per oltre trent'anni Jensen Huang ha rappresentato il volto di Nvidia. La sua giacca di pelle nera, le presentazioni spettacolari e la capacità di raccontare il futuro dell'informatica hanno contribuito a trasformare un produttore di schede grafiche in uno dei protagonisti dell'economia mondiale.",
      "Il 12 novembre Nvidia ha annunciato le dimissioni del proprio fondatore dalla carica di amministratore delegato. La direzione dell'azienda è stata temporaneamente affidata a Colette Kress, già direttrice finanziaria del gruppo.",
      "Il 23 novembre, a meno di due settimane dall'annuncio, Nvidia ha comunicato il ritorno di Huang alla guida della società, dopo una decisione unanime del consiglio di amministrazione.",
      "Nel frattempo, l'azienda ha presentato risultati finanziari che raccontano una realtà apparentemente distante dalle difficoltà della transizione societaria. Il fatturato trimestrale ha raggiunto 115,8 miliardi di dollari, più del doppio rispetto allo stesso periodo dell'anno precedente.",
      "La domanda, a questo punto, non riguarda soltanto il futuro di Nvidia. Riguarda il futuro di un'intera industria.",
    ],
  },
  {
    heading: "Vendere gli strumenti della rivoluzione",
    paragraphs: [
      "Durante la corsa all'oro americana dell'Ottocento, non tutti coloro che cercavano il prezioso metallo riuscirono ad arricchirsi. Un'opportunità economica importante era rappresentata anche dalla vendita degli strumenti necessari per estrarlo.",
      "Nvidia occupa oggi una posizione per certi versi analoga.",
      "Mentre le aziende tecnologiche competono per sviluppare assistenti virtuali, sistemi autonomi e modelli linguistici sempre più sofisticati, il gruppo americano fornisce una parte fondamentale dell'infrastruttura necessaria al loro funzionamento.",
      "Non deve necessariamente indovinare quale applicazione di intelligenza artificiale avrà maggiore successo. Beneficia della competizione tra le aziende che cercano di costruirla.",
      "È una posizione industriale straordinariamente favorevole.",
    ],
  },
  {
    heading: "I numeri di una trasformazione",
    paragraphs: [
      "Dei 115,8 miliardi di dollari di ricavi trimestrali, 107,6 provengono dalla divisione Data Center. L'utile netto ha raggiunto i 65,3 miliardi.",
      "Quasi il 93% del fatturato dipende dunque dal segmento dei centri di elaborazione dati.",
      "Per comprendere la portata di questa trasformazione è sufficiente ricordare che, per molti anni, Nvidia era conosciuta soprattutto dagli appassionati di videogiochi.",
      "Oggi le sue tecnologie sono utilizzate per addestrare modelli di intelligenza artificiale, elaborare informazioni scientifiche e alimentare infrastrutture digitali su scala industriale.",
      "Il videogioco non è scomparso. È semplicemente diventato una componente molto meno centrale del suo modello economico.",
    ],
  },
  {
    heading: "Il potere di un ecosistema",
    paragraphs: [
      "La forza di Nvidia non risiede esclusivamente nella qualità dei suoi semiconduttori.",
      "Nel corso degli anni l'azienda ha costruito, attraverso la piattaforma CUDA, un ecosistema di strumenti software, librerie e competenze utilizzato da ricercatori e sviluppatori.",
      "Sostituire un processore con quello di un concorrente può sembrare un'operazione relativamente semplice. Sostituire un'intera infrastruttura tecnologica, sulla quale sono stati costruiti programmi e formati professionisti, è una questione molto più complessa.",
      "È questo uno degli elementi che rendono la competizione particolarmente difficile.",
      "Le grandi aziende tecnologiche stanno sviluppando soluzioni alternative e processori proprietari, ma ridurre la dipendenza da Nvidia richiede tempo, investimenti e competenze.",
    ],
  },
  {
    heading: "Un'azienda oltre il suo fondatore",
    paragraphs: [
      "La storia dell'industria tecnologica è ricca di aziende la cui identità è stata profondamente legata alla figura di un singolo imprenditore.",
      "Steve Jobs per Apple, Bill Gates per Microsoft e Jensen Huang per Nvidia.",
      "Il ritorno di Huang non cancella gli interrogativi emersi durante la sua breve assenza. Quanto può essere autonoma un'organizzazione la cui identità pubblica è così profondamente legata al proprio fondatore?",
      "Nvidia dispone oggi di risorse finanziarie, competenze e rapporti commerciali che vanno ben oltre la figura di Huang.",
      "La nuova piattaforma Vera Rubin, le cui consegne sono state annunciate insieme ai risultati trimestrali, rappresenta un elemento di continuità nella strategia tecnologica del gruppo.",
      "Resta da capire se l'azienda saprà conservare, nel lungo periodo, la capacità di anticipare le trasformazioni del mercato che ha caratterizzato la sua storia, indipendentemente dalle vicende dei suoi dirigenti.",
    ],
  },
  {
    heading: "Chi pagherà il conto dell'intelligenza artificiale?",
    paragraphs: [
      "Esiste però una contraddizione che i risultati finanziari di Nvidia non possono risolvere.",
      "I ricavi del produttore di semiconduttori rappresentano, dall'altra parte della transazione, un costo per le aziende che acquistano le sue tecnologie.",
      "A questi investimenti si aggiungono quelli necessari per costruire centri dati, acquistare energia elettrica, raffreddare le infrastrutture e mantenere operativi i sistemi.",
      "La sostenibilità economica dell'intelligenza artificiale dipenderà dalla capacità di trasformare queste spese in servizi, produttività e ricavi.",
      "Non è sufficiente che una tecnologia sia rivoluzionaria. Deve anche trovare un modello economico capace di sostenerne la diffusione.",
      "Nvidia, almeno per il momento, ha trovato il proprio.",
      "La vera incognita è se riusciranno a fare altrettanto tutti coloro che stanno acquistando i suoi prodotti.",
    ],
  },
];

function ArticoloNvidia() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />

      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
          <Link
            to="/"
            className="transition-colors hover:text-foreground"
          >
            ← Homepage
          </Link>
        </div>

        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-sans text-[11px] uppercase tracking-wide text-muted-foreground">
              Economia
              <span className="mx-2">·</span>
              <time dateTime="2026-11-24">
                24 novembre 2026
              </time>
              <span className="mx-2">·</span>
              4 min di lettura
            </p>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">
              {title}
            </h1>

            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {subtitle}
            </p>

            <p className="mt-6 font-sans text-xs text-muted-foreground">
              Di Andrea Turinghi
            </p>
          </header>

          <figure className="mt-10">
            <img
              src={cover}
              alt="Jensen Huang, fondatore e amministratore delegato di Nvidia"
              className="h-auto w-full"
              fetchPriority="high"
            />

            <figcaption className="mt-3 font-sans text-xs text-muted-foreground">
              Jensen Huang, fondatore e amministratore delegato di Nvidia.
            </figcaption>
          </figure>

          <div className="mx-auto mt-12 max-w-2xl font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map((group, groupIndex) => (
              <section
                key={group.heading ?? `intro-${groupIndex}`}
                className="space-y-6"
              >
                {group.heading && (
                  <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">
                    {group.heading}
                  </h2>
                )}

                {group.paragraphs.map(
                  (paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className={
                        groupIndex === 0 && paragraphIndex === 0
                          ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[54px] first-letter:font-bold first-letter:leading-[0.85]"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>

          <section className="mx-auto mt-14 max-w-2xl border-y border-border py-8">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Nvidia in numeri
            </p>

            <div className="mt-7 grid grid-cols-2 gap-8">
              <div>
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  115,8 mld $
                </p>
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  Ricavi trimestrali
                </p>
              </div>

              <div>
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  +103%
                </p>
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  Crescita su base annua
                </p>
              </div>

              <div>
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  65,3 mld $
                </p>
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  Utile netto
                </p>
              </div>

              <div>
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  107,6 mld $
                </p>
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  Ricavi Data Center
                </p>
              </div>
            </div>

            <p className="mt-8 font-sans text-[10px] text-muted-foreground">
              Fonte: Nvidia, risultati del terzo trimestre
              dell'esercizio fiscale 2027, pubblicati il
              17 novembre 2026.
            </p>
          </section>

          <section className="mx-auto mt-10 max-w-2xl">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-wide">
              Fonti
            </h2>

            <div className="mt-4 space-y-3 font-sans text-xs leading-relaxed text-muted-foreground">
              <p>
                <a
                  href="https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Nvidia — Annuncio della transizione
                  societaria, 12 novembre 2026
                </a>
              </p>

              <p>
                <a
                  href="https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Nvidia — Risultati finanziari,
                  17 novembre 2026
                </a>
              </p>

              <p>
                <a
                  href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Nvidia — Reintegro di Jensen Huang,
                  23 novembre 2026
                </a>
              </p>
            </div>
          </section>

          <div className="mt-14 border-t border-foreground pt-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
            <p>
              Andrea Turinghi è uno pseudonimo editoriale
              di ONIRIXA.
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span>Andrea Turinghi</span>

              <Link
                to="/"
                className="transition-colors hover:text-foreground"
              >
                Torna alla homepage →
              </Link>
            </div>
          </div>
        </article>
      </main>

      <EditorialFooter />
    </div>
  );
}
