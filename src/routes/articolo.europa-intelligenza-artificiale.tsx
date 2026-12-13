
import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";
import europaAiCover from "@/assets/onirixa/europa-ai.jpg";

export const Route = createFileRoute("/articolo/europa-intelligenza-artificiale")({
  head: () => ({
    meta: [
      {
        title: "L'Europa non può limitarsi a regolare l'intelligenza artificiale — ONIRIXA",
      },
      {
        name: "description",
        content: "Al vertice di Dublino, i leader europei discutono di investimenti, autonomia tecnologica e competitività.",
      },
      {
        property: "og:title",
        content: "L'Europa non può limitarsi a regolare l'intelligenza artificiale",
      },
      {
        property: "og:description",
        content: "La sfida europea è costruire un'alternativa alla dipendenza dalle grandi aziende americane e cinesi.",
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: ArticoloEuropaAI,
});

const paragraphGroups: { heading?: string; paragraphs: string[] }[] = [
  {
    paragraphs: [
      "Per anni l'Europa ha cercato di ritagliarsi un ruolo nella rivoluzione digitale attraverso la regolamentazione. Mentre gli Stati Uniti costruivano le grandi piattaforme tecnologiche e la Cina investiva nelle proprie infrastrutture, Bruxelles lavorava alla definizione delle regole. Una scelta comprensibile, ma che oggi rischia di non essere più sufficiente.",
      "Il Consiglio europeo informale di Dublino del 13 novembre mette al centro del confronto proprio l'intelligenza artificiale. Non soltanto come innovazione tecnologica, ma come questione industriale, economica e politica.",
      "Al confronto partecipano anche Arthur Mensch, amministratore delegato della francese Mistral AI, e Geoffrey Hinton, premio Nobel per la Fisica nel 2024 e tra i principali protagonisti dello sviluppo dell'intelligenza artificiale moderna.",
    ],
  },
  {
    heading: "Il problema della dipendenza",
    paragraphs: [
      "L'Europa dispone di università prestigiose, centri di ricerca, competenze scientifiche e un tessuto industriale avanzato. Eppure, una parte significativa delle infrastrutture digitali utilizzate dalle imprese europee appartiene a società straniere.",
      "Il problema non riguarda soltanto i chatbot. Riguarda i semiconduttori, i servizi cloud, i centri di elaborazione dati e la capacità di sviluppare modelli di intelligenza artificiale avanzati.",
      "Un'impresa europea può utilizzare l'intelligenza artificiale per migliorare la propria produttività, ma se la tecnologia, l'infrastruttura e la gestione dei dati dipendono da fornitori esterni, una parte importante del valore economico prodotto finisce altrove.",
      "È una questione che ricorda, almeno in parte, quella della dipendenza energetica. Cambia la materia prima, ma rimane il problema di quanto un continente possa essere autonomo quando non controlla gli strumenti indispensabili alla propria economia.",
    ],
  },
  {
    heading: "La partita degli investimenti",
    paragraphs: [
      "La Commissione europea punta a mobilitare oltre 30 miliardi di euro per la realizzazione di sette grandi infrastrutture dedicate all'intelligenza artificiale, le cosiddette AI Gigafactories.",
      "Il progetto prevede fino a 10 miliardi di finanziamenti pubblici e almeno 20 miliardi di investimenti privati. L'obiettivo è mettere a disposizione di imprese, università e ricercatori una capacità di calcolo che oggi risulta difficilmente accessibile per molte realtà europee.",
      "La cifra è importante, ma rappresenta un obiettivo di investimento, non una spesa già realizzata. La vera difficoltà sarà trasformare gli annunci in infrastrutture operative e queste ultime in opportunità industriali.",
      "Costruire un centro di calcolo, infatti, non significa automaticamente costruire un ecosistema tecnologico competitivo.",
    ],
  },
  {
    heading: "Non serve necessariamente una Silicon Valley europea",
    paragraphs: [
      "Una delle tentazioni del dibattito europeo è quella di cercare di replicare il modello americano. Ma l'Europa possiede caratteristiche economiche differenti.",
      "La manifattura tedesca, la meccanica italiana, l'industria farmaceutica, l'automazione e la ricerca scientifica rappresentano settori nei quali l'intelligenza artificiale potrebbe generare un valore significativo.",
      "Un'azienda che utilizza algoritmi per ridurre gli sprechi energetici, migliorare la qualità della produzione o prevedere il guasto di un macchinario non conquista necessariamente le prime pagine dei giornali. Può però diventare più competitiva.",
      "La forza europea potrebbe risiedere proprio nella capacità di integrare l'intelligenza artificiale nell'economia reale, senza per questo rinunciare allo sviluppo di tecnologie proprie.",
    ],
  },
  {
    heading: "Le regole non bastano, ma servono",
    paragraphs: [
      "Il dibattito sulla competitività non dovrebbe trasformarsi in una contrapposizione semplicistica tra innovazione e regolamentazione.",
      "La tutela dei dati personali, la sicurezza dei sistemi e la responsabilità delle imprese sono questioni concrete. Un'intelligenza artificiale utilizzata negli ospedali, nelle banche o nelle pubbliche amministrazioni non può essere trattata come un semplice prodotto di intrattenimento.",
      "Allo stesso tempo, un sistema normativo eccessivamente complesso rischia di penalizzare soprattutto le imprese più piccole, che non dispongono delle risorse economiche e legali delle grandi multinazionali.",
      "La sfida europea consiste nel trovare un equilibrio tra queste esigenze.",
    ],
  },
  {
    heading: "Il rischio di diventare soltanto consumatori",
    paragraphs: [
      "L'Europa non deve necessariamente vincere ogni competizione tecnologica. Deve però conservare la capacità di scegliere quali tecnologie utilizzare, come svilupparle e a quali condizioni affidare i propri dati.",
      "Se nei prossimi anni le imprese europee diventeranno grandi utilizzatrici dell'intelligenza artificiale senza partecipare in misura significativa alla sua produzione, il continente rischierà di finanziare la crescita industriale di altri Paesi.",
      "Il vertice di Dublino rappresenta un tentativo di affrontare questa contraddizione.",
      "Perché il futuro dell'Europa nell'intelligenza artificiale non dipenderà soltanto dalla qualità delle regole che saprà scrivere, ma anche dalla qualità delle tecnologie che sarà in grado di costruire.",
    ],
  },
];

function ArticoloEuropaAI() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />

      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-foreground">
            ← Homepage
          </Link>
        </div>

        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-sans text-[11px] uppercase tracking-wide text-muted-foreground">
              Tecnologia <span className="mx-2">·</span> 13 novembre 2026 <span className="mx-2">·</span> 4 min di lettura
            </p>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">
              L'Europa non può limitarsi a regolare l'intelligenza artificiale
            </h1>

            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Al vertice di Dublino, i leader europei discutono di investimenti, autonomia tecnologica e competitività. La sfida è costruire un'alternativa alla dipendenza dalle grandi aziende americane e cinesi.
            </p>

            <p className="mt-6 font-sans text-xs text-muted-foreground">
              Di Andrea Turinghi
            </p>
          </header>

          <figure className="mt-10">
            <img
              src={europaAiCover}
              alt="L'Europa e la sfida dell'intelligenza artificiale"
              className="h-auto w-full"
            />

            <figcaption className="mt-3 font-sans text-xs text-muted-foreground">
              La competitività tecnologica europea passa attraverso lo sviluppo dell'intelligenza artificiale.
            </figcaption>
          </figure>

          <div className="mx-auto mt-12 max-w-2xl space-y-6 font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map((group, groupIndex) => (
              <div key={group.heading ?? `intro-${groupIndex}`}>
                {group.heading && (
                  <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">
                    {group.heading}
                  </h2>
                )}

                {group.paragraphs.map((paragraph, paragraphIndex) => (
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
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-foreground pt-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
            <p>Andrea Turinghi è uno pseudonimo editoriale di ONIRIXA.</p>

            <div className="mt-5 flex items-center justify-between">
              <span>Andrea Turinghi</span>

              <Link to="/" className="transition-colors hover:text-foreground">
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
